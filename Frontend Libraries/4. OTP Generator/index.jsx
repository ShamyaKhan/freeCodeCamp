const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [expired, setExpired] = useState(false);
  const intervalRef = useRef(null);

  const handleGenerateOTP = () => {
    const newOTP = Math.floor(100000 + Math.random() * 900000);
    setOtp(newOTP.toString());
    setTimer(5);
    setIsRunning(true);
    setExpired(false);
  };

  useEffect(() => {
    if (isRunning && timer > 0) {
      intervalRef.current = setTimeout(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (isRunning && timer === 0) {
      setIsRunning(false);
      setExpired(true);
    }

    return () => clearTimeout(intervalRef.current);
  }, [timer, isRunning]);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">{otp || "Click 'Generate OTP' to get a code"}</h2>
      <p id="otp-timer" aria-live="assertive">
        {isRunning
          ? `Expires in: ${timer} seconds`
          : expired
            ? "OTP expired. Click the button to generate a new OTP."
            : ""}
      </p>
      <button
        id="generate-otp-button"
        onClick={handleGenerateOTP}
        disabled={isRunning}
      >
        Generate OTP
      </button>
    </div>
  );
};
