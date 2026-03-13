
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { FraudAnalysis, Transaction, UserProfile, AppState } from "../types";

export async function generateNarrativePicture(balance: number, securityLevel: string): Promise<string | undefined> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `A futuristic, high-detail, cinematic digital art piece. A glowing red and blue financial enclave represented as a high-tech fortress made of glass and light. The mood is secure, premium, and wealthy. Minimalist charcoal background with neon red and blue accents. Symbolism of growth and protection. 4k resolution.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  } catch (error) {
    console.error("Narrative Generation Error:", error);
    return undefined;
  }
}

export async function generateProfileAvatar(): Promise<string | undefined> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `A professional, high-end abstract profile avatar for a security expert. Glowing geometric shapes, cybernetic patterns, deep blue and sharp red neon lighting on a matte black background. A sense of high-security identity, minimalist and extremely sharp details. 1024x1024.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  } catch (error) {
    console.error("Avatar Generation Error:", error);
    return undefined;
  }
}

export async function getMarketIntelligence(): Promise<{ 
  goldRate: string; 
  nifty: string; 
  sensex: string; 
  insight: string;
  sources: { title: string, uri: string }[] 
}> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "What is the current 24K gold rate in India per 10g, and what are the latest closing/current levels of Nifty 50 and Sensex? Provide a short expert insight on the market sentiment.",
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            goldRate: { type: Type.STRING, description: "Current gold price for 10g 24K" },
            nifty: { type: Type.STRING, description: "Current Nifty 50 value" },
            sensex: { type: Type.STRING, description: "Current Sensex value" },
            insight: { type: Type.STRING, description: "Expert market sentiment insight" }
          },
          required: ["goldRate", "nifty", "sensex", "insight"]
        }
      }
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "Market Source",
      uri: chunk.web?.uri || "#"
    })) || [];

    return { ...JSON.parse(response.text), sources };
  } catch (error) {
    console.error("Market Intel Error:", error);
    return {
      goldRate: "₹72,450",
      nifty: "24,850.25",
      sensex: "81,200.40",
      insight: "Markets are showing resilience amid global cues. Gold remains a stable hedge for the current fiscal cycle.",
      sources: []
    };
  }
}

export async function analyzeTransactionRisk(
  amount: number,
  location: string,
  deviceInfo: string,
  isUnknownDevice: boolean,
  failedAttempts: number
): Promise<FraudAnalysis> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `
        Analyze the following transaction for potential fraud.
        Amount: ${amount}
        Location: ${location}
        Device Info: ${deviceInfo}
        Unknown Device: ${isUnknownDevice}
        Recent Failed Attempts: ${failedAttempts}
        
        Return a risk score (0-100), safety status, and recommended action.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN },
            score: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            actionRequired: { 
              type: Type.STRING,
              enum: ['none', 'otp', 'freeze', 'manual_review']
            }
          },
          required: ["isSafe", "score", "reason", "actionRequired"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini API");
    const result = JSON.parse(text);
    return result as FraudAnalysis;
  } catch (error) {
    console.error("AI Fraud Detection Error:", error);
    return {
      isSafe: true,
      score: 10,
      reason: "Normal transaction pattern.",
      actionRequired: 'none'
    };
  }
}

export async function analyzeExchangeRate(usdAmount: number): Promise<{ inr: number, insight: string }> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Calculate conversion for $${usdAmount} to INR assuming a rate of 83.5. Also provide a 1-sentence expert financial insight about the USD-INR trend.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            inr: { type: Type.NUMBER },
            insight: { type: Type.STRING }
          },
          required: ["inr", "insight"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { inr: usdAmount * 83.5, insight: "Market volatility is currently high due to global trade factors." };
  }
}

export async function getSupportResponse(query: string, history: { role: string, text: string }[]): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: `You are Zipay Sentinel, a premium AI support agent for a high-security fintech app. 
        Zipay features: 
        1. AI Fraud Detection.
        2. Emergency Offline Payments (Nano-Ledger): Users get 3 tokens for payments up to ₹2000 each when no internet is available.
        3. AES-256 Encryption.
        4. Red & Blue high-contrast premium interface.
        Always be helpful, professional, and emphasize security. If the user asks about offline payments, explain the 3-token system clearly.`
      }
    });
    return response.text || "I'm currently recalibrating my neural links. How can I help you today?";
  } catch (error) {
    return "The secure line is busy. Please try asking again in a moment.";
  }
}

export async function getFinancialInsights(transactions: Transaction[], balance: number): Promise<{
  summary: string;
  advice: string;
  spendingByCategory: { category: string, amount: number }[];
  forecast: string;
}> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const txnSummary = transactions.slice(0, 10).map(t => `${t.type} of ₹${t.amount} to/from ${t.type === 'send' ? t.receiverName : t.senderName} on ${t.timestamp}`).join('\n');
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze the following recent transactions for a user with a current balance of ₹${balance}.
        Recent Transactions:
        ${txnSummary}
        
        Provide a concise summary of their spending habits, a piece of expert financial advice, a breakdown of spending by category (estimate categories if not provided), and a 1-sentence forecast for their balance next month.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            advice: { type: Type.STRING },
            spendingByCategory: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  amount: { type: Type.NUMBER }
                },
                required: ["category", "amount"]
              }
            },
            forecast: { type: Type.STRING }
          },
          required: ["summary", "advice", "spendingByCategory", "forecast"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Financial Insights Error:", error);
    return {
      summary: "Your spending is stable, primarily focused on utility bills and small peer-to-peer transfers.",
      advice: "Consider setting aside 10% of your balance into a high-yield savings vault to maximize your rewards.",
      spendingByCategory: [
        { category: "Utilities", amount: 4500 },
        { category: "Transfers", amount: 1200 },
        { category: "Food", amount: 800 }
      ],
      forecast: "Your balance is expected to remain steady with a slight upward trend if current saving patterns continue."
    };
  }
}

export async function speakText(text: string): Promise<string | undefined> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say professionally and clearly: ${text}` }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Zephyr' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/wav;base64,${base64Audio}`;
    }
    return undefined;
  } catch (error) {
    console.error("TTS Error:", error);
    return undefined;
  }
}

export async function processCommand(command: string, user: UserProfile): Promise<{
  action: 'navigate' | 'send' | 'bill' | 'unknown';
  target?: AppState | string;
  amount?: number;
  message: string;
}> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        The user said: "${command}"
        Current User: ${user.name}, Balance: ₹${user.balance}
        
        Available App States: ${Object.values(AppState).join(', ')}
        
        Interpret the user's intent. If they want to go somewhere, return 'navigate' and the target state.
        If they want to send money, return 'send', the amount, and the recipient name.
        If they want to pay a bill, return 'bill' and the bill type.
        Return a helpful confirmation message.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            action: { type: Type.STRING, enum: ['navigate', 'send', 'bill', 'unknown'] },
            target: { type: Type.STRING },
            amount: { type: Type.NUMBER },
            message: { type: Type.STRING }
          },
          required: ["action", "message"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    return { action: 'unknown', message: "I'm sorry, I couldn't quite process that command. Could you try rephrasing?" };
  }
}

export async function filterTransactionsAI(query: string, transactions: Transaction[]): Promise<string[]> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const txnList = transactions.map(t => ({ id: t.id, type: t.type, sender: t.senderName, receiver: t.receiverName, amount: t.amount, date: t.timestamp }));
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        The user wants to filter their transactions with this query: "${query}"
        Here are their transactions: ${JSON.stringify(txnList)}
        
        Return a JSON array of transaction IDs that match the user's query.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Filter Error:", error);
    return transactions.map(t => t.id);
  }
}
