import { Share2, FileText, ChevronRight, Eye, EyeOff, Activity, AlertTriangle, Check } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import React, { useRef, useState } from "react";

const Analysis = () => {
    const [viewMode, setViewMode] = useState('original'); // 'original', 'contour', 'overlay'
    const [feedback, setFeedback] = useState('');
    const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const analysisData = location.state?.analysisData;
    const imagePreview = location.state?.imagePreview;
    const gradcamImage = location.state?.gradcamImage;
    const imgRef = useRef(null);
    const [imgBox, setImgBox] = useState(null);

    if (!analysisData) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'white' }}>
                <h2>No analysis data found.</h2>
                <button className="btn btn-primary" onClick={() => navigate('/upload')} style={{ marginTop: '1rem' }}>
                    Go to Upload
                </button>
            </div>
        );
    }

    const { quality_check, expert_used, result } = analysisData;

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem', height: 'calc(100vh - 140px)' }}>
            {/* Main Image Area */}
            <div className="glass-panel" style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '1rem',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem',
                    zIndex: 10
                }}>
                    <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
                        <button
                            className={`btn ${viewMode === 'overlay' ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => setViewMode('overlay')}
                            style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}
                        >
                            Overlay
                        </button>
                        <button
                            className={`btn ${viewMode === 'original' ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => setViewMode('original')}
                            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                        >
                            Original
                        </button>
                        <button
                            className={`btn ${viewMode === 'contour' ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => setViewMode('contour')}
                            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
                        >
                            Contour Map
                        </button>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-ghost" style={{ padding: '0.5rem' }}><Share2 size={18} /></button>
                        <button className="btn btn-ghost" style={{ padding: '0.5rem' }}><FileText size={18} /></button>
                    </div>
                </div>

                <div style={{
                    flex: 1,
                    background: '#000',
                    borderRadius: 'var(--radius-md)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}>
                {imagePreview ? (
                    <div
                        style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        }}
                    >
                        {/* ORIGINAL IMAGE */}
                        <img
                        ref={imgRef}
                        src={imagePreview}
                        alt="Analysis Scan"
                        onLoad={() => {
                            if (imgRef.current) {
                            const rect = imgRef.current.getBoundingClientRect();
                            setImgBox({
                                width: rect.width,
                                height: rect.height,
                                top: imgRef.current.offsetTop,
                                left: imgRef.current.offsetLeft,
                            });
                            }
                        }}
                        style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                            objectFit: "contain",
                        }}
                        />

                        {/* CONTOUR MODE → ONLY GRADCAM (SAME SIZE & POSITION) */}
                        {viewMode === "contour" && gradcamImage && imgBox && (
                        <img
                            src={gradcamImage}
                            alt="Grad-CAM"
                            style={{
                            position: "absolute",
                            top: imgBox.top,
                            left: imgBox.left,
                            width: imgBox.width,
                            height: imgBox.height,
                            objectFit: "contain",
                            pointerEvents: "none",
                            }}
                        />
                        )}

                        {/* OVERLAY MODE → ORIGINAL + GRADCAM (ALIGNED, 0.5 OPACITY) */}
                        {viewMode === "overlay" && gradcamImage && imgBox && (
                        <img
                            src={gradcamImage}
                            alt="Grad-CAM Overlay"
                            style={{
                            position: "absolute",
                            top: imgBox.top,
                            left: imgBox.left,
                            width: imgBox.width,
                            height: imgBox.height,
                            objectFit: "contain",
                            opacity: 0.5,
                            mixBlendMode: "screen",
                            pointerEvents: "none",
                            }}
                        />
                        )}
                    </div>
                    ) : (
                    <div
                        style={{
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(180deg, #111 0%, #222 50%, #111 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#444",
                        fontSize: "2rem",
                        position: "relative",
                        }}
                    >
                        [ IMAGE NOT FOUND ]
                    </div>
                    )}

                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowY: 'auto' }}>

                <div className="glass-panel" style={{ padding: '1.5rem', borderLeft: `4px solid ${result.triage === 'URGENT' ? 'var(--color-danger)' : 'var(--color-success)'}` }}>
                    <h4 style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>AI Diagnosis</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'black' }}>{result.prediction}</h2>
                        <div style={{
                            background: result.triage === 'URGENT' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                            color: result.triage === 'URGENT' ? 'var(--color-danger)' : 'var(--color-success)',
                            padding: '0.3rem 0.8rem',
                            borderRadius: '20px',
                            fontWeight: 'bold'
                        }}>
                            {result.triage}
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                            <span>Pneumonia Probability</span>
                            <span>{(result.pneumonia_probability * 100).toFixed(2)}%</span>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                            <div style={{ height: '100%', width: `${result.pneumonia_probability * 100}%`, background: 'var(--color-danger)' }}></div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem', marginTop: '1rem' }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>False Classification (Normal)</span>
                            <span style={{ color: 'var(--color-text-muted)' }}>{(result.normal_probability * 100).toFixed(5)}%</span>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${result.normal_probability * 100}%`, background: 'var(--color-success)' }}></div>
                        </div>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                        Routed to <strong>{expert_used.toUpperCase()} EXPERT</strong> based on initial feature extraction.
                    </p>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Quality Check</h3>
                        <span style={{
                            color: quality_check.quality === 'GOOD' ? 'var(--color-success)' : 'var(--color-warning)',
                            fontWeight: 'bold',
                            fontSize: '0.9rem'
                        }}>
                            {quality_check.quality}
                        </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.3rem' }}>Blur Score</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{quality_check.blur_score.toFixed(2)}</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.3rem' }}>Mean Intensity</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{quality_check.mean_intensity.toFixed(2)}</div>
                        </div>
                    </div>

                    {quality_check.warnings.length > 0 ? (
                        <div style={{
                            background: 'rgba(245, 158, 11, 0.1)',
                            border: '1px solid rgba(245, 158, 11, 0.3)',
                            borderRadius: '8px',
                            padding: '1rem'
                        }}>
                            <h4 style={{ color: 'var(--color-warning)', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <AlertTriangle size={16} /> Warnings
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {quality_check.warnings.map((warning, idx) => (
                                    <li key={idx} style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>• {warning}</li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <div style={{
                            background: 'rgba(34, 197, 94, 0.05)',
                            borderRadius: '8px',
                            padding: '0.8rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.9rem',
                            color: 'var(--color-success)'
                        }}>
                            <Check size={16} /> Image quality is sufficient for analysis.
                        </div>
                    )}
                </div>

                {/* Feedback Section */}
                <div className="glass-panel" style={{ padding: '1rem' }}>
                    <h4 style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Radiologist Feedback</h4>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <textarea
                            className="input"
                            placeholder="Enter your feedback here..."
                            style={{
                                flex: 5,
                                minHeight: '60px',
                                resize: 'none',
                                fontSize: '0.9rem',
                                padding: '0.5rem'
                            }}
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        />
                        <button
                            className="btn btn-primary"
                            style={{
                                flex: 1,
                                padding: '0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem'
                            }}
                            onClick={() => {
                                if (feedback.trim()) {
                                    setShowFeedbackPopup(true);
                                    setFeedback('');
                                }
                            }}
                        >
                            Submit
                        </button>
                    </div>
                </div>

                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Generate PDF Report
                </button>

            </div>
            {/* Thank You Popup */}
            {showFeedbackPopup && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div className="glass-panel" style={{
                        padding: '2rem',
                        maxWidth: '400px',
                        width: '90%',
                        textAlign: 'center',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                    }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'white', fontWeight: 'normal' }}>Thank you for your valuable feedback.</h3>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                            <button
                                className="btn btn-primary"
                                onClick={() => setShowFeedbackPopup(false)}
                            >
                                Okay
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Analysis;