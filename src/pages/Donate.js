import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import QR from '../images/QR.png'

const Donate = () => {
    const [selectedAmount, setSelectedAmount] = useState(50);
    const [customAmount, setCustomAmount] = useState("");
    const [showPayment, setShowPayment] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const [isPaymentActive, setIsPaymentActive] = useState(false);

    const donationAmounts = [25, 50, 100, 200, 500];

    // Inline styles
    const styles = {
        donate: {
            marginTop: '110px',
            marginBottom: '50px',
            textAlign: 'center',
            padding: '50px 20px',
            minHeight: '100vh',
            backgroundColor: '#f8f9fa'
        },
        container: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        title: {
            color: 'rgb(237, 7, 1)',
            marginBottom: '30px',
            fontSize: '2.5rem',
            fontWeight: 'bold'
        },
        subtitle: {
            fontSize: '18px',
            lineHeight: '1.6',
            marginBottom: '40px',
            color: '#666',
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto'
        },
        donationSection: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '50px',
            maxWidth: '1200px',
            margin: '0 auto',
            textAlign: 'left'
        },
        donationOptions: {
            background: 'white',
            padding: '40px',
            borderRadius: '15px',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
            border: '1px solid #f0f0f0'
        },
        optionsTitle: {
            color: '#333',
            marginBottom: '25px',
            fontSize: '1.5rem',
            fontWeight: '600'
        },
        amountButtons: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
            gap: '15px',
            marginBottom: '30px'
        },
        amountBtn: {
            padding: '15px 20px',
            border: '2px solid #e0e0e0',
            background: 'white',
            color: '#333',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        },
        amountBtnActive: {
            borderColor: 'rgb(237, 7, 1)',
            background: 'rgb(237, 7, 1)',
            color: 'white'
        },
        customAmount: {
            marginBottom: '30px'
        },
        customLabel: {
            display: 'block',
            marginBottom: '10px',
            color: '#555',
            fontWeight: '500'
        },
        customInput: {
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
        },
        currencySymbol: {
            position: 'absolute',
            left: '15px',
            color: '#666',
            fontWeight: '600',
            zIndex: 1
        },
        customInputField: {
            width: '100%',
            padding: '15px 15px 15px 35px',
            border: '2px solid #e0e0e0',
            borderRadius: '10px',
            fontSize: '16px',
            outline: 'none',
            transition: 'border-color 0.3s ease'
        },
        donationSummary: {
            background: '#f8f9fa',
            padding: '25px',
            borderRadius: '10px',
            marginBottom: '30px'
        },
        summaryTitle: {
            color: '#333',
            marginBottom: '20px',
            fontSize: '1.2rem'
        },
        summaryItem: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '10px',
            padding: '8px 0'
        },
        summaryItemTotal: {
            borderTop: '2px solid #e0e0e0',
            paddingTop: '15px',
            marginTop: '15px',
            fontWeight: '600',
            fontSize: '1.1rem'
        },
        amount: {
            color: 'rgb(237, 7, 1)',
            fontWeight: '600'
        },
        fee: {
            color: '#666'
        },
        donateBtn: {
            width: '100%',
            padding: '18px',
            background: 'rgb(237, 7, 1)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
        },
        donateBtnDisabled: {
            background: '#ccc',
            cursor: 'not-allowed'
        },
        donationInfo: {
            padding: '20px'
        },
        infoTitle: {
            color: '#333',
            marginBottom: '30px',
            fontSize: '1.5rem',
            fontWeight: '600',
            textAlign: 'center'
        },
        infoCards: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '25px'
        },
        infoCard: {
            background: 'white',
            padding: '30px 25px',
            borderRadius: '15px',
            boxShadow: '0 5px 15px rgba(0, 0, 0, 0.08)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
        },
        infoIcon: {
            fontSize: '3rem',
            marginBottom: '20px'
        },
        infoCardTitle: {
            color: '#333',
            marginBottom: '15px',
            fontSize: '1.2rem',
            fontWeight: '600'
        },
        infoCardText: {
            color: '#666',
            lineHeight: '1.6',
            margin: 0,
            fontSize: '14px'
        },
        paymentSection: {
            maxWidth: '1000px',
            margin: '0 auto'
        },
        paymentContainer: {
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            border: '1px solid #f0f0f0'
        },
        paymentHeader: {
            background: 'linear-gradient(135deg, rgb(237, 7, 1), #163172)',
            color: 'white',
            padding: '30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        paymentHeaderTitle: {
            margin: 0,
            fontSize: '1.8rem',
            fontWeight: '600'
        },
        timer: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
        },
        timerLabel: {
            fontSize: '14px',
            opacity: 0.9
        },
        timerValue: {
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '8px 15px',
            borderRadius: '25px',
            fontWeight: '600',
            fontSize: '1.1rem',
            minWidth: '80px',
            textAlign: 'center'
        },
        timerValueWarning: {
            background: '#ff6b6b',
            animation: 'pulse 1s infinite'
        },
        paymentContent: {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 0
        },
        paymentImage: {
            position: 'relative',
            background: '#f8f9fa',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        },
        gatewayImage: {
            width: '100%',
            maxWidth: '400px',
            borderRadius: '10px',
            marginBottom: '20px'
        },
        paymentOverlay: {
            textAlign: 'center'
        },
        qrCode: {
            marginBottom: '20px'
        },
        qrPlaceholder: {
            width: '150px',
            height: '150px',
            background: 'white',
            border: '2px solid #333',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto'
        },
        qrSquares: {
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2px',
            width: '120px',
            height: '120px'
        },
        qrSquare: {
            background: '#333',
            borderRadius: '2px'
        },
        scanText: {
            color: '#666',
            fontWeight: '500',
            margin: 0
        },
        paymentDetails: {
            padding: '40px',
            background: 'white'
        },
        paymentSummary: {
            marginBottom: '30px'
        },
        paymentSummaryTitle: {
            color: '#333',
            marginBottom: '20px',
            fontSize: '1.3rem'
        },
        paymentItem: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 0',
            borderBottom: '1px solid #f0f0f0'
        },
        paymentItemTotal: {
            borderBottom: 'none',
            borderTop: '2px solid #e0e0e0',
            paddingTop: '15px',
            marginTop: '15px',
            fontWeight: '600',
            fontSize: '1.1rem'
        },
        paymentInstructions: {
            marginBottom: '30px'
        },
        instructionsTitle: {
            color: '#333',
            marginBottom: '15px',
            fontSize: '1.1rem'
        },
        instructionsList: {
            color: '#666',
            lineHeight: '1.8',
            paddingLeft: '20px'
        },
        instructionsItem: {
            marginBottom: '8px'
        },
        paymentActions: {
            display: 'flex',
            gap: '15px'
        },
        cancelBtn: {
            flex: 1,
            padding: '15px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: '#f8f9fa',
            color: '#666',
            border: '2px solid #e0e0e0'
        },
        helpBtn: {
            flex: 1,
            padding: '15px',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: '#163172',
            color: 'white',
            border: '2px solid #163172'
        }
    };

    useEffect(() => {
        let timer;
        if (isPaymentActive && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsPaymentActive(false);
            setShowPayment(false);
            setTimeLeft(300);
        }
        return () => clearInterval(timer);
    }, [isPaymentActive, timeLeft]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleDonate = () => {
        const amount = customAmount || selectedAmount;
        if (amount > 0) {
            setShowPayment(true);
            setIsPaymentActive(true);
            setTimeLeft(300);
        }
    };

    const handleAmountSelect = (amount) => {
        setSelectedAmount(amount);
        setCustomAmount("");
    };

    const handleCustomAmountChange = (e) => {
        setCustomAmount(e.target.value);
        setSelectedAmount(0);
    };

    const closePayment = () => {
        setShowPayment(false);
        setIsPaymentActive(false);
        setTimeLeft(300);
    };

    const getCurrentAmount = () => {
        return customAmount || selectedAmount;
    };

    return (
        <div>
            <div style={styles.donate}>
                <div style={styles.container}>
                    <div className="row">
                        <div className="col-12">
                            <h1 style={styles.title}>Make a Donation</h1>
                            <p style={styles.subtitle}>
                                Your generous contribution helps us continue our mission to provide quality education to children in underserved communities. 
                                Every donation makes a difference in a child's life.
                            </p>
                            
                            {!showPayment ? (
                                <div className="donation-section" style={styles.donationSection}>
                                    <div className="donation-options" style={styles.donationOptions}>
                                        <h3 style={styles.optionsTitle}>Select Donation Amount</h3>
                                        <div className="amount-buttons" style={styles.amountButtons}>
                                            {donationAmounts.map((amount) => (
                                                <button
                                                    key={amount}
                                                    style={{
                                                        ...styles.amountBtn,
                                                        ...(selectedAmount === amount ? styles.amountBtnActive : {})
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        if (selectedAmount !== amount) {
                                                            e.target.style.borderColor = 'rgb(237, 7, 1)';
                                                            e.target.style.color = 'rgb(237, 7, 1)';
                                                            e.target.style.transform = 'translateY(-2px)';
                                                        }
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        if (selectedAmount !== amount) {
                                                            e.target.style.borderColor = '#e0e0e0';
                                                            e.target.style.color = '#333';
                                                            e.target.style.transform = 'translateY(0)';
                                                        }
                                                    }}
                                                    onClick={() => handleAmountSelect(amount)}
                                                >
                                                    ₹{amount}
                                                </button>
                                            ))}
                                        </div>
                                        
                                        <div style={styles.customAmount}>
                                            <label style={styles.customLabel} htmlFor="customAmount">
                                                Or enter a custom amount:
                                            </label>
                                            <div style={styles.customInput}>
                                                <span style={styles.currencySymbol}>₹</span>
                                                <input
                                                    type="number"
                                                    id="customAmount"
                                                    value={customAmount}
                                                    onChange={handleCustomAmountChange}
                                                    placeholder="Enter amount"
                                                    min="1"
                                                    style={styles.customInputField}
                                                    onFocus={(e) => {
                                                        e.target.style.borderColor = 'rgb(237, 7, 1)';
                                                    }}
                                                    onBlur={(e) => {
                                                        e.target.style.borderColor = '#e0e0e0';
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        
                                        <div style={styles.donationSummary}>
                                            <h4 style={styles.summaryTitle}>Your Donation Summary</h4>
                                            <div style={styles.summaryItem}>
                                                <span>Donation Amount:</span>
                                                <span style={styles.amount}>₹{getCurrentAmount()}</span>
                                            </div>
                                            <div style={{...styles.summaryItem, ...styles.summaryItemTotal}}>
                                                <span>Total:</span>
                                                <span style={styles.amount}>₹{(parseFloat(getCurrentAmount()) + 0).toFixed(2)}</span>
                                            </div>
                                        </div>
                                        
                                        <button 
                                            style={{
                                                ...styles.donateBtn,
                                                ...(getCurrentAmount() <= 0 ? styles.donateBtnDisabled : {})
                                            }}
                                            onMouseEnter={(e) => {
                                                if (getCurrentAmount() > 0) {
                                                    e.target.style.background = '#163172';
                                                    e.target.style.transform = 'translateY(-2px)';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (getCurrentAmount() > 0) {
                                                    e.target.style.background = 'rgb(237, 7, 1)';
                                                    e.target.style.transform = 'translateY(0)';
                                                }
                                            }}
                                            onClick={handleDonate}
                                            disabled={getCurrentAmount() <= 0}
                                        >
                                            Donate Now
                                        </button>
                                    </div>
                                    
                                    <div className="donation-info" style={styles.donationInfo}>
                                        <h3 style={styles.infoTitle}>How Your Donation Helps</h3>
                                        <div className="info-cards" style={styles.infoCards}>
                                            <div 
                                                className="info-card"
                                                style={styles.infoCard}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-5px)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                }}
                                            >
                                                <div style={styles.infoIcon}>🎓</div>
                                                <h4 style={styles.infoCardTitle}>Education Support</h4>
                                                <p style={styles.infoCardText}>Provides learning resources and educational materials for children</p>
                                            </div>
                                            <div 
                                                className="info-card"
                                                style={styles.infoCard}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-5px)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                }}
                                            >
                                                <div style={styles.infoIcon}>💝</div>
                                                <h4 style={styles.infoCardTitle}>School Supplies</h4>
                                                <p style={styles.infoCardText}>Provides books, stationery, and learning materials</p>
                                            </div>
                                            <div 
                                                className="info-card"
                                                style={styles.infoCard}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-5px)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                }}
                                            >
                                                <div style={styles.infoIcon}>🏫</div>
                                                <h4 style={styles.infoCardTitle}>Learning Centers</h4>
                                                <p style={styles.infoCardText}>Establishes and maintains educational facilities</p>
                                            </div>
                                            <div 
                                                className="info-card"
                                                style={styles.infoCard}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'translateY(-5px)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'translateY(0)';
                                                }}
                                            >
                                                <div style={styles.infoIcon}>📢</div>
                                                <h4 style={styles.infoCardTitle}>Awareness Campaigns</h4>
                                                <p style={styles.infoCardText}>Raises awareness on the importance of education</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div style={styles.paymentSection}>
                                    <div style={styles.paymentContainer}>
                                        <div style={styles.paymentHeader}>
                                            <h2 style={styles.paymentHeaderTitle}>Complete Your Donation</h2>
                                            <div style={styles.timer}>
                                                <span style={styles.timerLabel}>Time remaining:</span>
                                                <span style={{
                                                    ...styles.timerValue,
                                                    ...(timeLeft < 60 ? styles.timerValueWarning : {})
                                                }}>
                                                    {formatTime(timeLeft)}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        <div className="payment-content" style={styles.paymentContent}>
                                            <div className="payment-image" style={styles.paymentImage}>
                                                <img 
                                                    src={QR} 
                                                    alt="Payment Gateway"
                                                    style={styles.gatewayImage}
                                                />
                                            </div>
                                            
                                            <div className="payment-details" style={styles.paymentDetails}>
                                                <div style={styles.paymentSummary}>
                                                    <h3 style={styles.paymentSummaryTitle}>Payment Summary</h3>
                                                    <div style={styles.paymentItem}>
                                                        <span>Donation Amount:</span>
                                                        <span>₹{getCurrentAmount()}</span>
                                                    </div>
                                                    <div style={{...styles.paymentItem, ...styles.paymentItemTotal}}>
                                                        <span>Total Amount:</span>
                                                        <span>₹{(parseFloat(getCurrentAmount()) + 0).toFixed(2)}</span>
                                                    </div>
                                                </div>
                                                
                                                <div style={styles.paymentInstructions}>
                                                    <h4 style={styles.instructionsTitle}>Payment Instructions:</h4>
                                                    <ol style={styles.instructionsList}>
                                                        <li style={styles.instructionsItem}>Scan the QR code with your mobile payment app</li>
                                                        <li style={styles.instructionsItem}>Enter the amount: <strong>₹{(parseFloat(getCurrentAmount()) + 0).toFixed(2)}</strong></li>
                                                        <li style={styles.instructionsItem}>Complete the payment within the time limit</li>
                                                        <li style={styles.instructionsItem}>You will receive a confirmation email</li>
                                                    </ol>
                                                </div>
                                                
                                                <div style={styles.paymentActions}>
                                                    <button style={styles.cancelBtn} onClick={closePayment}>
                                                        Cancel Payment
                                                    </button>
                                                    <button style={styles.helpBtn}>
                                                        Need Help?
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Donate;