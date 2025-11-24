'use client';

import { Button } from '@/components/ui/button';
import { CheckCircle2, Copy, CreditCard, QrCode } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PaymentPage() {
    const router = useRouter();
    const [method, setMethod] = useState<'pix' | 'card'>('pix');
    const [copied, setCopied] = useState(false);
    const [cardData, setCardData] = useState({ number: '', holder: '', expiry: '', cvv: '' });
    const pixKey = "14793677452";

    const handleCopy = () => {
        navigator.clipboard.writeText(pixKey);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handlePayment = () => {
        if (method === 'card') {
            if (!cardData.number || !cardData.holder || !cardData.expiry || !cardData.cvv) {
                alert("Please fill in all credit card fields.");
                return;
            }
        }
        // Mock payment verification
        console.log(`Verifying ${method.toUpperCase()} payment...`);
        setTimeout(() => {
            router.push('/dashboard');
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold">Complete Subscription</h1>
                    <p className="text-gray-400">Unlock full access for <span className="text-primary font-bold">R$ 100/month</span></p>
                </div>

                <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-6">
                    {/* Payment Method Toggle */}
                    <div className="flex p-1 bg-black/20 rounded-lg">
                        <button
                            onClick={() => setMethod('pix')}
                            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${method === 'pix' ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            PIX
                        </button>
                        <button
                            onClick={() => setMethod('card')}
                            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${method === 'card' ? 'bg-primary text-black shadow-lg' : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            Credit Card
                        </button>
                    </div>

                    {method === 'pix' ? (
                        <div className="space-y-6 text-center">
                            <div className="bg-white p-4 rounded-xl inline-block">
                                <QrCode className="w-48 h-48 text-black" />
                            </div>

                            <div className="space-y-2">
                                <p className="text-sm text-gray-400">Pix Key (CPF)</p>
                                <div className="flex items-center gap-2 bg-black/20 p-3 rounded-lg border border-white/10">
                                    <code className="flex-1 text-lg font-mono">{pixKey}</code>
                                    <button onClick={handleCopy} className="p-2 hover:bg-white/10 rounded-md transition-colors">
                                        {copied ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs text-gray-400 uppercase font-bold">Card Number</label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                                    <input
                                        type="text"
                                        placeholder="0000 0000 0000 0000"
                                        className="w-full bg-black/20 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 focus:outline-none focus:border-primary transition-colors"
                                        value={cardData.number}
                                        onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-gray-400 uppercase font-bold">Cardholder Name</label>
                                <input
                                    type="text"
                                    placeholder="YOUR NAME"
                                    className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 focus:outline-none focus:border-primary transition-colors"
                                    value={cardData.holder}
                                    onChange={(e) => setCardData({ ...cardData, holder: e.target.value })}
                                />
                            </div>

                            <div className="flex gap-4">
                                <div className="space-y-2 flex-1">
                                    <label className="text-xs text-gray-400 uppercase font-bold">Expiry</label>
                                    <input
                                        type="text"
                                        placeholder="MM/YY"
                                        className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 focus:outline-none focus:border-primary transition-colors"
                                        value={cardData.expiry}
                                        onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 w-24">
                                    <label className="text-xs text-gray-400 uppercase font-bold">CVV</label>
                                    <input
                                        type="text"
                                        placeholder="123"
                                        className="w-full bg-black/20 border border-white/10 rounded-lg p-2.5 focus:outline-none focus:border-primary transition-colors"
                                        value={cardData.cvv}
                                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={handlePayment}
                        className="w-full py-6 text-lg font-bold shadow-xl shadow-primary/20"
                        variant="primary"
                    >
                        {method === 'pix' ? "I've made the payment" : "Pay Now"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
