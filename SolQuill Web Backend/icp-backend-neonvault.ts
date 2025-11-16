// giveback.mo - Corrected: 20% of TOTAL platform revenue
import { HashMap } from "mo:base/HashMap";
import { List } from "mo:base/List";
import { Time } from "mo:base/Time";
import { Float } = "mo:base/Float";
import { Int } = "mo:base/Int";
import { Nat } = "mo:base/Nat";
import { Random } = "mo:base/Random";
import { Principal } = "mo:base/Principal";

module {
  public type Submission = {
    id: Text;
    wallet: Text;
    ipHash: Text;
    paymentMemo: Text;
    timestamp: Int;
    isVerified: Bool;
    monthKey: Text;
  };

  public type MonthlyRevenue = {
    monthKey: Text;
    totalRevenue: Float; // ALL revenue: poems + duels + addons + $0.10 fees
    givebackSubmissions: Nat; // Count of $0.10 submissions
  };

  public type MonthlyStats = {
    monthKey: Text;
    totalRevenue: Float;
    givebackSubmissions: Nat;
    winnerCount: Nat;
    prizePerWinner: Float;
    winners: List<Winner>;
    isDistributed: Bool;
    distributionDate: Int;
  };

  public type Winner = {
    wallet: Text;
    amountReceived: Float;
    rank: Nat;
  };

  public class GivebackSystem() {
    // Store submissions
    private var submissions = HashMap.HashMap<Text, Submission>(100, Text.equal, Text.hash);
    
    // Track monthly revenue (from ALL sources)
    private var monthlyRevenue = HashMap.HashMap<Text, MonthlyRevenue>(12, Text.equal, Text.hash);
    
    // Store final stats after distribution
    private var monthlyStats = HashMap.HashMap<Text, MonthlyStats>(12, Text.equal, Text.hash);
    
    // Indexes for anti-cheat
    private var walletIndex = HashMap.HashMap<Text, Text>(100, Text.equal, Text.hash); // wallet -> monthKey
    private var ipIndex = HashMap.HashMap<Text, Text>(100, Text.equal, Text.hash); // ipHash -> monthKey

    // === CRITICAL: Track ALL revenue from main business logic ===
    public func recordMonthlyRevenue(amountSol: Float): async () {
      let monthKey = getCurrentMonthKey();
      let current = switch (monthlyRevenue.get(monthKey)) {
        case (?rev) { rev };
        case null { 
          { monthKey = monthKey; totalRevenue = 0.0; givebackSubmissions = 0 }
        };
      };
      
      monthlyRevenue.put(monthKey, {
        current with totalRevenue = current.totalRevenue + amountSol
      });
    };

    // Submit wallet to giveback pool (after $0.10 payment verified)
    public func submitGivebackEntry(wallet: Text, ipHash: Text, paymentMemo: Text): async Result<Text, Text> {
      let monthKey = getCurrentMonthKey();
      
      // === ANTI-CHEAT: One wallet per IP per month ===
      switch (walletIndex.get(wallet)) {
        case (?existingMonth) {
          if (existingMonth == monthKey) {
            return #err("Wallet already submitted this month");
          };
        };
        case null {};
      };
      
      switch (ipIndex.get(ipHash)) {
        case (?existingMonth) {
          if (existingMonth == monthKey) {
            return #err("IP already submitted this month");
          };
        };
        case null {};
      };

      // === ANTI-CHEAT: Max 100 submissions per month ===
      let currentRevenue = switch (monthlyRevenue.get(monthKey)) {
        case (?rev) { rev };
        case null { { monthKey = monthKey; totalRevenue = 0.0; givebackSubmissions = 0 } };
      };
      
      if (currentRevenue.givebackSubmissions >= 100) {
        return #err("Monthly submission limit reached (max 100)");
      };

      let submissionId = generateId(wallet, monthKey);
      let submission: Submission = {
        id = submissionId;
        wallet = wallet;
        ipHash = ipHash;
        paymentMemo = paymentMemo;
        timestamp = Time.now();
        isVerified = true; // Already verified by backend before calling
        monthKey = monthKey;
      };

      submissions.put(submissionId, submission);
      walletIndex.put(wallet, monthKey);
      ipIndex.put(ipHash, monthKey);
      
      // Increment submission count (note: the $0.10 was already added via recordMonthlyRevenue)
      monthlyRevenue.put(monthKey, {
        currentRevenue with givebackSubmissions = currentRevenue.givebackSubmissions + 1
      });

      #ok(submissionId);
    };

    // === WINNER SELECTION: 20% of TOTAL revenue ===
    public func selectWinners(monthKey: Text): async Result<List<Winner>, Text> {
      // Get verified submissions for month
      let verifiedSubs = getVerifiedSubmissionsForMonth(monthKey);
      let subCount = List.size(verifiedSubs);
      
      if (subCount < 3) {
        return #err("Not enough submissions (minimum 3)");
      };

      // Calculate winner count: 30% of submissions
      let winnerCount = Int.abs(subCount) / 3;

      // Get total revenue for month
      let revenue = switch (monthlyRevenue.get(monthKey)) {
        case (?rev) { rev };
        case null { return #err("No revenue data for month") };
      };

      // === PRIZE POOL: 20% of TOTAL monthly revenue ===
      let prizePool = revenue.totalRevenue * 0.20;
      let prizePerWinner = prizePool / Float.fromInt(winnerCount);

      // Random selection
      let winners = selectRandomWinners(verifiedSubs, winnerCount, prizePerWinner);

      // Store stats
      let stats: MonthlyStats = {
        monthKey = monthKey;
        totalRevenue = revenue.totalRevenue;
        givebackSubmissions = revenue.givebackSubmissions;
        winnerCount = winnerCount;
        prizePerWinner = prizePerWinner;
        winners = winners;
        isDistributed = true;
        distributionDate = Time.now();
      };
      monthlyStats.put(monthKey, stats);

      // Clear old submissions to save space (keep last 3 months)
      clearOldSubmissions(monthKey);

      #ok(winners);
    };

    // === QUERY METHODS ===
    public func getSubmissionStatus(ipHash: Text, wallet: Text): async Result<Bool, Text> {
      let monthKey = getCurrentMonthKey();
      
      // Check if wallet or IP already submitted
      switch (walletIndex.get(wallet)) {
        case (?m) if (m == monthKey) { return #err("Wallet already submitted"); };
        case _ {};
      };
      
      switch (ipIndex.get(ipHash)) {
        case (?m) if (m == monthKey) { return #err("IP already submitted"); };
        case _ {};
      };

      #ok(true);
    };

    public func getCurrentStats(): async MonthlyStats {
      let monthKey = getCurrentMonthKey();
      
      switch (monthlyStats.get(monthKey)) {
        case (?stats) { return stats };
        case null {
          // Calculate projected stats
          let revenue = switch (monthlyRevenue.get(monthKey)) {
            case (?rev) { rev };
            case null { { monthKey = monthKey; totalRevenue = 0.0; givebackSubmissions = 0 } };
          };

          let projectedWinners = Int.abs(revenue.givebackSubmissions) / 3;
          let projectedPrize = (revenue.totalRevenue * 0.20) / Float.fromInt(projectedWinners);

          return {
            monthKey = monthKey;
            totalRevenue = revenue.totalRevenue;
            givebackSubmissions = revenue.givebackSubmissions;
            winnerCount = projectedWinners;
            prizePerWinner = projectedPrize;
            winners = List.nil();
            isDistributed = false;
            distributionDate = 0;
          };
        };
      };
    };

    public func getAllMonthlyStats(): async List<MonthlyStats> {
      var result = List.nil<MonthlyStats>();
      for ((_, stats) in monthlyStats.entries()) {
        result := List.push(stats, result);
      };
      result;
    };

    // === HELPER FUNCTIONS ===
    private func getVerifiedSubmissionsForMonth(monthKey: Text): List<Submission> {
      var result = List.nil<Submission>();
      for ((_, sub) in submissions.entries()) {
        if (sub.monthKey == monthKey and sub.isVerified) {
          result := List.push(sub, result);
        };
      };
      result;
    };

    private func selectRandomWinners(subs: List<Submission>, count: Nat, prize: Float): List<Winner> {
      let array = List.toArray(subs);
      var winners = List.nil<Winner>();
      var usedIndices = HashMap.HashMap<Nat, Bool>(10, Nat.equal, Nat.hash);
      
      var i: Nat = 0;
      while (i < count and i < array.size()) {
        let idx = Random.nat(array.size());
        
        switch (usedIndices.get(idx)) {
          case (?true) { continue };
          case null {};
        };
        
        usedIndices.put(idx, true);
        
        let winner: Winner = {
          wallet = array[idx].wallet;
          amountReceived = prize;
          rank = i;
        };
        winners := List.push(winner, winners);
        i += 1;
      };
      
      winners;
    };

    private func clearOldSubmissions(currentMonthKey: Text) {
      // Keep current and previous 2 months, delete older
      // Simplified - implement actual month logic
      let entries = submissions.entries();
      for ((id, sub) in entries) {
        if (sub.monthKey != currentMonthKey and sub.monthKey != getPreviousMonthKey(1) and sub.monthKey != getPreviousMonthKey(2)) {
          submissions.delete(id);
        };
      };
    };

    private func generateId(wallet: Text, monthKey: Text): Text {
      wallet # "_" # monthKey # "_" # Int.toText(Time.now());
    };

    private func getCurrentMonthKey(): Text {
      // In production, implement proper date formatting
      // For now: "2024-01"
      "2024-01"
    };

    private func getPreviousMonthKey(offset: Nat): Text {
      "2023-12" // Placeholder
    };
  };
};