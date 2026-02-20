import { Calendar, Clock, CheckCircle, HelpCircle, Star, ArrowRight, User } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const NaturalFertilityWebinarScreen = () => {
    const navigate = useNavigate();

    const registrationLink = "https://rzp.io/rzp/bm099ZnR";

    const testimonials = [
        {
            quote: "We’ve read so many conflicting things online. This session finally gave us clarity on what actually matters in naturopathy and what to ignore. It felt like a breath of fresh air.",
            author: "R & M",
            location: "Bangalore"
        },
        {
            quote: "I appreciated how balanced the approach was — not extreme, not restrictive. It helped me understand how simple naturopathic principles can gently support the body for conception.",
            author: "Isha",
            location: "New Delhi"
        },
        {
            quote: "We attended the session together and it brought a sense of calm and clarity we didn’t even realise we needed. The way Rachna explains things is so grounding and reassuring.",
            author: "A & S",
            location: "Mumbai"
        },
        {
            quote: "For the first time, we felt seen and understood in this phase. The session gave us a new perspective on preparing for conception — with more balance and emotional ease.",
            author: "Neha & Rohan",
            location: "Gurgaon"
        }
    ];

    const learningPoints = [
        "Couple-Friendly Practices",
        "Naturopathy Fertility Framework",
        "Routine & Stability",
        "Mental Clarity"
    ];

    const whoItHelps = [
        "PCOS & PCOD",
        "Unexplained Infertility",
        "Trying to conceive",
        "Blocked Fallopian Tubes",
        "Irregular Periods",
        "Pregnancy Planning",
        "Low Sperm Count",
        "Failed IVF",
        "Hormonal Imbalance",
        "Abnormal Sperm Motability"
    ];

    const faqs = [
        {
            question: "Is this session only for women?",
            answer: "Not at all. Anyone preparing for conception — individually or as a couple — will benefit from this session. Many couples choose to attend together for shared understanding."
        },
        {
            question: "Will this replace medical treatment?",
            answer: "No. These practices support your body emotionally, mentally & hormonally — they complement medical treatment, not replace it."
        },
        {
            question: "Will this session talk about naturopathy in a practical way?",
            answer: "Yes - you’ll gain a simple, easy‑to‑understand view of how naturopathic principles can support your mind, body and inner environment during pre‑conception. It’s shared in a calm, practical and modern way."
        },
        {
            question: "Is this session about strict diets, remedies or treatments?",
            answer: "No. This session is not about strict routines or medical‑style treatment. It offers gentle, balanced and realistic guidance that you can adapt into your lifestyle with ease."
        }
    ];

    return (
        <div style={{ color: "var(--text-dark)", backgroundColor: "#fff" }}>
            {/* HERO SECTION */}
            <section style={{
                padding: "100px 20px 80px",
                background: "linear-gradient(135deg, #f0f7f7 0%, #ffffff 100%)",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{
                    position: "absolute",
                    top: "-100px",
                    right: "-100px",
                    width: "400px",
                    height: "400px",
                    background: "rgba(61, 122, 122, 0.05)",
                    borderRadius: "50%",
                    zIndex: 0
                }} />

                <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                    <div style={{
                        display: "inline-block",
                        background: "rgba(61, 122, 122, 0.1)",
                        padding: "8px 20px",
                        borderRadius: "50px",
                        color: "var(--primary)",
                        fontWeight: "600",
                        fontSize: "14px",
                        marginBottom: "24px",
                        letterSpacing: "1px",
                        textTransform: "uppercase"
                    }}>
                        Live Masterclass
                    </div>
                    <h1 style={{
                        fontSize: "clamp(32px, 5vw, 56px)",
                        lineHeight: "1.2",
                        marginBottom: "24px",
                        color: "var(--primary)",
                        //fontFamily: "'Playfair Display', serif"
                    }}>
                        Boost Your Natural Fertility - The Holistic Way
                    </h1>
                    <p style={{
                        fontSize: "18px",
                        lineHeight: "1.8",
                        color: "var(--text-light)",
                        marginBottom: "40px",
                        maxWidth: "650px",
                        marginInline: "auto"
                    }}>
                        For couples who wish to prepare for conception with clarity, calm and intention.
                        A nurturing, globally trained holistic expert, Rachnaji has been supporting couples
                        to approach conception with clarity and emotional ease using natural science (Naturopathy).
                    </p>

                    <div style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "30px",
                        flexWrap: "wrap",
                        marginBottom: "40px"
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <Calendar size={24} color="var(--primary)" />
                            <span style={{ fontWeight: "600" }}>28th February 2026</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <Clock size={24} color="var(--primary)" />
                            <span style={{ fontWeight: "600" }}>3pm - 4pm IST</span>
                        </div>
                    </div>

                    <a
                        href={registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "12px",
                            background: "var(--accent)",
                            color: "#fff",
                            padding: "18px 44px",
                            borderRadius: "50px",
                            fontSize: "18px",
                            fontWeight: "700",
                            textDecoration: "none",
                            boxShadow: "0 15px 30px rgba(234, 179, 8, 0.3)",
                            transition: "all 0.3s ease"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-3px)";
                            e.currentTarget.style.background = "var(--accent-dark)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)";
                            e.currentTarget.style.background = "var(--accent)";
                        }}
                    >
                        Register here (Rs 100 only)
                        <ArrowRight size={20} />
                    </a>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section style={{ padding: "80px 20px", backgroundColor: "#fff" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    <h2 style={{
                        textAlign: "center",
                        fontSize: "36px",
                        marginBottom: "50px",
                        //fontFamily: "'Playfair Display', serif"
                    }}>What Couples Say</h2>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "30px"
                    }}>
                        {testimonials.map((t, i) => (
                            <div key={i} style={{
                                padding: "40px",
                                borderRadius: "24px",
                                background: "var(--surface)",
                                border: "1px solid rgba(0,0,0,0.05)",
                                position: "relative"
                            }}>
                                <Star size={24} color="var(--accent)" fill="var(--accent)" style={{ marginBottom: "20px" }} />
                                <p style={{
                                    fontSize: "16px",
                                    lineHeight: "1.7",
                                    fontStyle: "italic",
                                    marginBottom: "24px",
                                    color: "var(--text-dark)"
                                }}>
                                    "{t.quote}"
                                </p>
                                <div>
                                    <div style={{ fontWeight: "700", color: "var(--primary)" }}>{t.author}</div>
                                    <div style={{ fontSize: "14px", color: "var(--text-light)" }}>{t.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHAT YOU WILL LEARN */}
            <section style={{ padding: "80px 20px", backgroundColor: "#fdfcf7" }}>
                <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "50px" }}>
                        <h2 style={{ fontSize: "36px", marginBottom: "20px", 
                            //fontFamily: "'Playfair Display', serif" 
                            }}>
                            What you will learn in this 60‑minute session
                        </h2>
                        <p style={{ color: "var(--text-light)", fontSize: "18px" }}>In this gentle and informative session, you will learn:</p>
                    </div>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: "20px"
                    }}>
                        {learningPoints.map((point, i) => (
                            <div key={i} style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "15px",
                                padding: "24px",
                                background: "#fff",
                                borderRadius: "16px",
                                boxShadow: "0 4px 15px rgba(0,0,0,0.03)"
                            }}>
                                <CheckCircle size={24} color="var(--primary)" />
                                <span style={{ fontWeight: "600" }}>{point}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHO THIS HELPS */}
            <section style={{ padding: "80px 20px", backgroundColor: "#fff" }}>
                <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
                    <h2 style={{
                        textAlign: "center",
                        fontSize: "36px",
                        marginBottom: "50px",
                        //fontFamily: "'Playfair Display', serif"
                    }}>Who this helps</h2>

                    <p style={{
                        textAlign: "center",
                        fontSize: "18px",
                        marginBottom: "40px",
                        color: "var(--text-light)",
                        maxWidth: "800px",
                        marginInline: "auto"
                    }}>
                        This session aids individuals and couples struggling with:
                    </p>

                    <div style={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: "12px"
                    }}>
                        {whoItHelps.map((item, i) => (
                            <div key={i} style={{
                                padding: "12px 24px",
                                background: "rgba(61, 122, 122, 0.05)",
                                border: "1px solid rgba(61, 122, 122, 0.1)",
                                borderRadius: "50px",
                                color: "var(--primary)",
                                fontWeight: "500",
                                fontSize: "15px"
                            }}>
                                {item}
                            </div>
                        ))}
                    </div>

                    <div style={{
                        textAlign: "center",
                        marginTop: "50px",
                        padding: "30px",
                        background: "var(--surface)",
                        borderRadius: "24px",
                        border: "1px dashed var(--primary-light)"
                    }}>
                        <p style={{ fontSize: "18px", fontWeight: "500", margin: 0 }}>
                            This session was created to bring clarity, comfort and alignment — so the journey into conception feels supported, grounded and intentional.
                        </p>
                    </div>
                </div>
            </section>

            {/* EXPERT SECTION */}
            <section style={{
                padding: "100px 20px",
                background: "linear-gradient(180deg, #fff 0%, #f0f7f7 100%)"
            }}>
                <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
                        gap: "60px",
                        alignItems: "center"
                    }}>
                        <div style={{ textAlign: "center" }}>
                            <div style={{
                                width: "300px",
                                height: "300px",
                                margin: "0 auto",
                                borderRadius: "30px",
                                overflow: "hidden",
                                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                                background: "#fff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                <User size={150} color="var(--primary-light)" strokeWidth={1} />
                            </div>
                        </div>
                        <div>
                            <div style={{
                                display: "inline-block",
                                background: "var(--primary)",
                                color: "#fff",
                                padding: "5px 15px",
                                borderRadius: "4px",
                                fontSize: "14px",
                                fontWeight: "600",
                                marginBottom: "15px"
                            }}>
                                MEET YOUR EXPERT
                            </div>
                            <h2 style={{ fontSize: "42px", marginBottom: "20px", 
                                //fontFamily: "'Playfair Display', serif"
                                 }}>Rachna</h2>
                            <p style={{ fontSize: "18px", lineHeight: "1.8", color: "var(--text-dark)", marginBottom: "24px" }}>
                                Rachna is a US‑trained Naturopathic Doctor specialising in women’s wellness and reproductive health,
                                offering a balanced approach that blends science with holistic healing in a calm, relatable and modern way.
                            </p>
                            <p style={{ fontSize: "16px", lineHeight: "1.8", color: "var(--text-light)", marginBottom: "30px" }}>
                                She holds a Masters in Natural Health Science (IMANAH, Florida, USA), a Masters in Yoga from SVYASA,
                                and has trained in Nutrition & Lifestyle in Pregnancy from Ludwig Maximilians University, Munich (Germany).
                                She is also certified in Naturopathy & Yoga from the Gandhi National Academy of Naturopathy, New Delhi.
                            </p>
                            <div style={{
                                padding: "20px",
                                borderLeft: "4px solid var(--accent)",
                                background: "rgba(234, 179, 8, 0.05)",
                                fontWeight: "600",
                                fontSize: "17px",
                                color: "var(--primary)"
                            }}>
                                Her intention is simple - to help couples approach conception with clarity, care and emotional ease.
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQS */}
            <section style={{ padding: "80px 20px", backgroundColor: "#fff" }}>
                <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                    <h2 style={{
                        textAlign: "center",
                        fontSize: "36px",
                        marginBottom: "50px",
                       // fontFamily: "'Playfair Display', serif"
                    }}>Common Questions</h2>

                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        {faqs.map((faq, i) => (
                            <div key={i} style={{
                                padding: "30px",
                                borderRadius: "16px",
                                background: "var(--surface)",
                                border: "1px solid rgba(0,0,0,0.03)"
                            }}>
                                <div style={{
                                    display: "flex",
                                    gap: "15px",
                                    marginBottom: "15px"
                                }}>
                                    <HelpCircle size={24} color="var(--primary)" style={{ flexShrink: 0 }} />
                                    <h3 style={{ fontSize: "19px", color: "var(--primary)", margin: 0 }}>{faq.question}</h3>
                                </div>
                                <p style={{
                                    margin: 0,
                                    paddingLeft: "39px",
                                    lineHeight: "1.7",
                                    color: "var(--text-light)"
                                }}>
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section style={{
                padding: "100px 20px",
                textAlign: "center",
                background: "var(--primary)",
                color: "#fff"
            }}>
                <div style={{ maxWidth: "700px", margin: "0 auto" }}>
                    <h2 style={{ color: "#fff", fontSize: "40px", marginBottom: "24px",
                        //fontFamily: "'Playfair Display', serif"
                          }}>
                        Begin Your Journey with Clarity
                    </h2>
                    <p style={{
                        fontSize: "20px",
                        opacity: 0.9,
                        marginBottom: "40px",
                        lineHeight: "1.6"
                    }}>
                        Reserve your spot in this nurturing 60-minute masterclass for only Rs 100.
                    </p>
                    <a
                        href={registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: "inline-block",
                            background: "var(--accent)",
                            color: "#fff",
                            padding: "20px 50px",
                            borderRadius: "50px",
                            fontSize: "20px",
                            fontWeight: "700",
                            textDecoration: "none",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                            transition: "all 0.3s ease"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "scale(1.05)";
                            e.currentTarget.style.background = "var(--accent-dark)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "scale(1)";
                            e.currentTarget.style.background = "var(--accent)";
                        }}
                    >
                        Register Now
                    </a>
                    <div style={{ marginTop: "30px", fontSize: "14px", opacity: 0.8 }}>
                        28th Feb 2026 • 3pm IST • Online via Zoom
                    </div>
                </div>
            </section>
        </div>
    );
};

export default NaturalFertilityWebinarScreen;
