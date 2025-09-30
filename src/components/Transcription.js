import React, { useState, useEffect } from 'react';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.lang = 'id-ID'; 
  recognition.interimResults = true;
}

const Transcription = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [finalTranscript, setFinalTranscript] = useState('');

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setTranscript(interimTranscript);
      if (final) {
        setFinalTranscript(prev => prev + final + '. ');
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
    };
    
    // Cleanup function
    return () => {
      recognition.stop();
    };
  }, []);

  const toggleListen = () => {
    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      setFinalTranscript(''); 
      setTranscript('');
      recognition.start();
      setIsListening(true);
    }
  };

  return (
    <div className="transcription-card">
      <h2>AI Voice to Notes</h2>
      <p>Klik "Mulai Merekam" dan mulailah berbicara. AI akan menuliskannya untuk Anda.</p>
      <div className="transcript-box">
        {finalTranscript}
        <span style={{ color: '#999' }}>{transcript}</span>
      </div>
      <button onClick={toggleListen} className="btn btn-primary">
        {isListening ? '🛑 Berhenti Merekam' : '🎙️ Mulai Merekam'}
      </button>
    </div>
  );
};

export default Transcription;