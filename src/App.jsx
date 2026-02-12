import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import './App.css';

// --- REPLACE THESE WITH YOUR ACTUAL KEYS ---
const supabase = createClient('https://idcpbulghjtunvrkiyrv.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlkY3BidWxnaGp0dW52cmtpeXJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAyODc0MDAsImV4cCI6MjA4NTg2MzQwMH0.VKICBwHMFraqQAo6KWckX-IH3P8KhPTkrbr1jVZ3R7I');

function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [hasMoved, setHasMoved] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const cardRef = useRef(null);

  const handleEnter = async () => {
    if (name.trim()) {
      await supabase.from('valentines').insert([{ name }]);
      setStep(2);
    }
  };

  const moveNo = () => {
    if (cardRef.current) {
      setHasMoved(true);
      setShowWarning(true);
      
      const card = cardRef.current.getBoundingClientRect();
      
      // Button is roughly 70px. Safety margin of 45px keeps it away from edges.
      const btnSize = 70; 
      const safety = 45; 

      // Boundary math: stay strictly within the card width/height
      const maxX = card.width - btnSize - safety;
      const minX = safety;
      const maxY = card.height - btnSize - safety;
      const minY = safety + 60; // Extra room for the top text

      const randomX = Math.random() * (maxX - minX) + minX;
      const randomY = Math.random() * (maxY - minY) + minY;

      setNoPos({ x: randomX, y: randomY });
    }
  };

  return (
    <div className="container">
      <div className="glow-overlay"></div>
      <AnimatePresence mode="wait">
        
        {step === 1 && (
          <motion.div key="1" className="raffle-card">
            <img src="/love1.jfif" className="card-image-bg opacity-30" alt="" />
            <div className="content-layer">
              <div className="header-text">
                <h1 className="title-primary">VALENTINE</h1>
                <h1 className="title-gold italic">Special Request</h1>
              </div>
              <div className="input-container">
                <input className="name-field" placeholder="ENTER NAME" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="button-row">
                <button className="bubble-btn bubble-yellow" onClick={handleEnter}>GO</button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="2" ref={cardRef} className="raffle-card">
            <img src="/love2.jfif" className="card-image-bg opacity-mid" alt="" />
            
            <div className="content-layer">
              <div className="header-text">
                <h2 className="title-primary">WILL YOU BE</h2>
                <h2 className="title-gold">MY VAL?</h2>
              </div>

              <div className="warning-container">
                {showWarning && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="no-warning-text">
                    "dem no born you well to pick no even after the special letter i give you" <br />is it untill you die of singleness?
                  </motion.p>
                )}
              </div>

              <div className="button-row">
                <button className="bubble-btn bubble-red" onClick={() => setStep(3)}>YES</button>
                {!hasMoved && <div className="btn-placeholder"></div>}
              </div>

              <motion.button 
                animate={hasMoved ? { left: noPos.x, top: noPos.y } : {}}
                onMouseEnter={moveNo}
                onTouchStart={moveNo}
                className={`bubble-btn bubble-black ${hasMoved ? 'absolute-no' : ''}`}
                style={!hasMoved ? { marginLeft: '15px' } : { position: 'absolute' }}
              >
                NO
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="3" className="raffle-card">
            <img src="/love3.jfif" className="card-image-bg opacity-30" alt="" />
            <div className="content-layer">
              <div className="winner-circle">
                 <img 
    src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHpueXp6Z3ZueXp6Z3ZueXp6Z3ZueXp6Z3ZueXp6Z3ZueXp6Z3ZueXAmZXA9djFfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/KztT2c4u8mYYUiMKdJ/giphy.gif" 
    className="winner-img" 
    alt="Success" 
    style={{
       width: '100%',
       height: '100%',
       objectFit: 'cover',   // This is the secret for circles
       objectPosition: 'center'
    }}
  />
              </div>
              <h1 className="title-primary">MY VAL!</h1>
              <h1 className="title-gold">As February 14 dey come close, I just wan check on you because this period dey always hard for una wey dey “independent and strong” by force 😭😂</h1>
              <p className="no-warning-text" style={{padding: '15px', fontSize: '12px'}}>
                "dem no born you to say no... na me you wan shame abi? 😌"
              </p>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;