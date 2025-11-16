import { CONFIG } from '../config';
import axios from 'axios';
import crypto from 'crypto';

export class GivebackManager {
  private icpCanisterId = CONFIG.ICP_CANISTER_ID;
  private icpHost = CONFIG.ICP_HOST;

  // === NEW: Called by poem/payment services to track ALL revenue ===
  async recordRevenue(amountSol: number): Promise<void> {
    try {
      await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/call`, {
        method: 'record_monthly_revenue',
        args: [amountSol.toString()]
      });
    } catch (error) {
      console.error('Failed to record revenue:', error);
      // Non-critical, don't throw
    }
  }

  // Submit wallet to giveback (after $0.10 payment)
  async submitEntry(wallet: string, ip: string, paymentMemo: string): Promise<{ success: boolean; id?: string; error?: string }> {
    const ipHash = this.hashIp(ip);
    
    try {
      const response = await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/call`, {
        method: 'submit_giveback_entry',
        args: [wallet, ipHash, paymentMemo]
      });
      
      return { success: true, id: response.data };
    } catch (error: any) {
      console.error('Giveback submission error:', error.response?.data || error);
      return { 
        success: false, 
        error: error.response?.data?.error || 'Submission failed' 
      };
    }
  }

  // Verify $0.10 payment (called after on-chain confirmation)
  async verifyPayment(paymentMemo: string): Promise<{ success: boolean; submission?: any }> {
    try {
      const response = await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/call`, {
        method: 'verify_giveback_payment',
        args: [paymentMemo]
      });
      
      return { success: true, submission: response.data };
    } catch (error) {
      console.error('Giveback verification error:', error);
      return { success: false };
    }
  }

  // Check if IP/wallet can submit
  async canSubmit(ip: string, wallet: string): Promise<{ canSubmit: boolean; error?: string }> {
    const ipHash = this.hashIp(ip);
    
    try {
      const response = await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/query`, {
        method: 'get_submission_status',
        args: [ipHash, wallet]
      });
      
      return { canSubmit: true };
    } catch (error: any) {
      return { 
        canSubmit: false, 
        error: error.response?.data?.error || 'Cannot submit' 
      };
    }
  }

  // Get current month stats
  async getCurrentStats(): Promise<any> {
    const response = await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/query`, {
      method: 'get_current_stats',
      args: []
    });
    
    return response.data;
  }

  // Admin: Select winners
  async selectWinners(monthKey: string): Promise<{ success: boolean; winners?: any[]; error?: string }> {
    try {
      const response = await axios.post(`${this.icpHost}/api/v2/canister/${this.icpCanisterId}/call`, {
        method: 'select_winners',
        args: [monthKey]
      });
      
      return { success: true, winners: response.data };
    } catch (error: any) {
      return { 
        success: false, 
        error: error.response?.data?.error || 'Selection failed' 
      };
    }
  }

  // Privacy-preserving IP hash
  private hashIp(ip: string): string {
    return crypto.createHash('sha256').update(ip).digest('hex').substring(0, 16);
  }
}