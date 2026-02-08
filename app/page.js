"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const WA_NUMBER = "2349039549262"; // REPLACE WITH YOUR ACTUAL WHATSAPP NUMBER
import FloatingHearts from "../components/FloatingHearts";
import InlineHeart from "../components/InlineHeart";
import InlineCupcake from "../components/InlineCupcake";
import WeekTimeline from "../components/WeekTimeline";
import MatrixText from "../components/MatrixText";

export default function Home() {
  const [scene, setScene] = useState(0);
  const [showCupcake, setShowCupcake] = useState(false);
  const [saudahStruck, setSaudahStruck] = useState(false);

  // Interaction State
  const [showInteraction, setShowInteraction] = useState(false);
  const [showNoButton, setShowNoButton] = useState(true);
  const [yesClicked, setYesClicked] = useState(false);

  // Suck You State
  const [showR, setShowR] = useState(false);
  const [bloody, setBloody] = useState(false);

  useEffect(() => {
    // 1-9 is standard flow
    const timers = [];

    // Scene 1: Intro
    timers.push(setTimeout(() => setScene(1), 500));
    timers.push(setTimeout(() => setScene(2), 4000));
    timers.push(setTimeout(() => setScene(3), 8500));

    // Scene 4: Timeline (Wait longer for animations)
    timers.push(setTimeout(() => setScene(4), 9000));

    // Scene 5: Elaborate stuff (Adjusted timing)
    timers.push(setTimeout(() => setScene(5), 18000));
    timers.push(setTimeout(() => setScene(6), 21500));
    timers.push(setTimeout(() => setScene(7), 25000));

    // Scene 8: Cupcake (singular fix)
    timers.push(setTimeout(() => setScene(8), 28500));
    timers.push(setTimeout(() => setSaudahStruck(true), 30500));
    timers.push(setTimeout(() => setShowCupcake(true), 31500));

    // Scene 9: Papa loves you (Normal emoji)
    timers.push(setTimeout(() => setScene(9), 34000));

    // Scene 10: Suck you -> Suck your...
    timers.push(setTimeout(() => setScene(10), 38000));
    timers.push(setTimeout(() => setShowR(true), 40000)); // Show R
    timers.push(setTimeout(() => setBloody(true), 40500)); // Turn bloody

    // Scene 11: Just kidding
    timers.push(setTimeout(() => setBloody(false), 42500));
    timers.push(setTimeout(() => setScene(11), 43000));

    // Scene 12: Charming shy mf
    timers.push(setTimeout(() => setScene(12), 46000));

    // Scene 13: Cook -> Interaction
    timers.push(setTimeout(() => setScene(13), 50000));
    timers.push(setTimeout(() => setShowInteraction(true), 51000));

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleYesClick = () => {
    setYesClicked(true);
    setShowNoButton(false);
    setTimeout(() => {
      window.location.href = `https://wa.me/${WA_NUMBER}?text=you%20are%20the%20best`;
    }, 2000);
  };

  const premiumVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -20,
      filter: "blur(5px)",
      transition: { duration: 0.5, ease: "easeIn" }
    }
  };

  return (
    <div className="container">
      <FloatingHearts />

      <div className="content">
        <AnimatePresence mode="wait">
          {/* Scene 1: If you're seeing this */}
          {scene === 1 && (
            <motion.div
              key="scene1"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h1 className="scene-text pink">
                if you&apos;re seeing this, you must be saudah
              </h1>
            </motion.div>
          )}

          {/* Scene 2: Idris has been waiting */}
          {scene === 2 && (
            <motion.div
              key="scene2"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="scene-text">
                idris has been waiting for you to say the magic word, but you&apos;re so stubborn
                <InlineHeart size={50} />
              </div>
            </motion.div>
          )}

          {/* Scene 3: Transition */}
          {scene === 3 && (
            <motion.div
              key="scene3"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            />
          )}

          {/* Scene 4: Timeline Matrix */}
          {scene === 4 && (
            <motion.div
              key="scene4"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ width: "100%", textAlign: "center" }}
            >
              <h2 className="scene-text" style={{ marginBottom: "1rem" }}>
                he&apos;s been waiting 7 days a week for 2 - 3 weeks
              </h2>
              <WeekTimeline />
              <div style={{ marginTop: "2rem" }}>
                <p className="scene-text green" style={{ fontSize: "2.5rem" }}>
                  and <MatrixText targetNumber={30} duration={3} />
                  , <MatrixText targetNumber={240} duration={4} /> minutes
                </p>
              </div>
            </motion.div>
          )}

          {/* Scene 5: Why all this elaborate stuff */}
          {scene === 5 && (
            <motion.div
              key="scene5"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text pink">
                why all this elaborate stuff??
              </h2>
            </motion.div>
          )}

          {/* Scene 6: Just to tell you */}
          {scene === 6 && (
            <motion.div
              key="scene6"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text">
                just to tell you he loves you too
              </h2>
            </motion.div>
          )}

          {/* Scene 7: He thinks sha */}
          {scene === 7 && (
            <motion.div
              key="scene7"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text">
                he thinks sha <span className="emoji">🤓</span>
              </h2>
            </motion.div>
          )}

          {/* Scene 8: Bye bye saudah / cupcakes */}
          {scene === 8 && (
            <motion.div
              key="scene8"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="cupcake-name">
                <h2 className="scene-text">
                  bye bye{" "}
                  <span className={saudahStruck ? "strikethrough" : ""}>
                    saudah
                  </span>
                </h2>

                <AnimatePresence>
                  {showCupcake && (
                    <motion.div
                      initial={{ opacity: 0, y: -100, rotate: -20 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{ type: "spring", bounce: 0.6, duration: 1 }}
                      style={{ display: "flex", alignItems: "center", gap: "10px" }}
                    >
                      <span className="scene-text pink">cupcake</span>
                      <InlineCupcake size={80} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Scene 9: Papa loves you */}
          {scene === 9 && (
            <motion.div
              key="scene9"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h1 className="final-text">
                papa loves you <span className="emoji" style={{ filter: 'none', WebkitTextFillColor: 'initial' }}>🫦💦</span>
              </h1>
            </motion.div>
          )}

          {/* Scene 10: Suck you/your */}
          {scene === 10 && (
            <motion.div
              key="scene10"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text">
                he can&apos;t wait to suck you
                <span style={{ position: 'relative', display: 'inline-block' }}>
                  {showR && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0, color: bloody ? '#ff0000' : '#fff' }}
                      style={{
                        marginLeft: '0px',
                        textShadow: bloody ? '0 0 10px red' : 'none',
                        transition: 'color 0.5s, text-shadow 0.5s'
                      }}
                    >
                      r
                    </motion.span>
                  )}
                  {bloody && (
                    <motion.span
                      initial={{ opacity: 0, y: 0 }}
                      animate={{ opacity: 1, y: 20 }}
                      transition={{ duration: 1 }}
                      style={{
                        position: 'absolute',
                        right: 0,
                        bottom: -10,
                        fontSize: '2rem',
                        color: 'red'
                      }}
                    >
                      🩸
                    </motion.span>
                  )}
                </span>
                ...
              </h2>
            </motion.div>
          )}

          {/* Scene 11: Just kidding */}
          {scene === 11 && (
            <motion.div
              key="scene11"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text">
                he&apos;s just kidding
              </h2>
            </motion.div>
          )}

          {/* Scene 12: Charming shy mf */}
          {scene === 12 && (
            <motion.div
              key="scene12"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <h2 className="scene-text pink">
                He&apos;s a charming shy mf, but also coolllll
              </h2>
            </motion.div>
          )}

          {/* Scene 13: Interaction */}
          {scene === 13 && (
            <motion.div
              key="scene13"
              variants={premiumVariants}
              initial="hidden"
              animate="visible"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
            >
              <h2 className="scene-text">
                He&apos;s hungry and wants to cook would you eat
              </h2>

              {showInteraction && (
                <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', height: '100px', alignItems: 'center', justifyContent: 'center' }}>
                  <AnimatePresence>
                    {!yesClicked && (
                      <motion.button
                        className="interaction-btn yes"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={handleYesClick}
                        layout
                      >
                        Yes
                      </motion.button>
                    )}

                    {yesClicked && (
                      <motion.button
                        className="interaction-btn yes"
                        initial={{ scale: 1 }}
                        animate={{ scale: 3, rotate: 360 }}
                        style={{ zIndex: 50 }}
                      >
                        YES!
                      </motion.button>
                    )}

                    {!yesClicked && showNoButton && (
                      <motion.button
                        className="interaction-btn"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        onClick={() => setShowNoButton(false)}
                      >
                        No
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
