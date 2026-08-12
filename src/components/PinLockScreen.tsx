import React, { useState } from "react";
import { Lock, Delete, ShieldCheck, Heart } from "lucide-react";

interface PinLockScreenProps {
  correctPin: string;
  userName: string;
  onUnlockSuccess: () => void;
}

export const PinLockScreen: React.FC<PinLockScreenProps> = ({
  correctPin,
  userName,
  onUnlockSuccess,
}) => {
  const [pinInput, setPinInput] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<boolean>(false);

  const handleKeyPress = (num: string) => {
    if (pinInput.length < 4) {
      const nextPin = pinInput + num;
      setPinInput(nextPin);
      setErrorMsg(false);

      if (nextPin.length === 4) {
        if (nextPin === correctPin) {
          onUnlockSuccess();
        } else {
          setErrorMsg(true);
          setTimeout(() => {
            setPinInput("");
          }, 400);
        }
      }
    }
  };

  const handleDelete = () => {
    setPinInput(pinInput.slice(0, -1));
    setErrorMsg(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1C1A] text-[#FAF9F6] flex flex-col items-center justify-between p-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col items-center pt-8 space-y-2 text-center">
        <div className="w-12 h-12 rounded-full bg-[#C05E41] flex items-center justify-center text-white shadow-lg">
          <Heart className="w-6 h-6 fill-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Akoma Health</h1>
        <p className="text-xs text-[#A8A29E]">
          Welcome back, {userName || "Sister"}. Enter your PIN to unlock.
        </p>
      </div>

      {/* PIN Dots Display */}
      <div className="flex flex-col items-center space-y-3">
        <div className="flex space-x-4 my-4">
          {[0, 1, 2, 3].map((idx) => {
            const isFilled = idx < pinInput.length;
            return (
              <div
                key={idx}
                className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  errorMsg
                    ? "bg-[#C05E41] scale-110 animate-bounce"
                    : isFilled
                    ? "bg-[#C05E41] scale-110"
                    : "border-2 border-[#3A3530] bg-transparent"
                }`}
              />
            );
          })}
        </div>

        {errorMsg && (
          <span className="text-xs text-[#C05E41] font-semibold animate-pulse">
            Incorrect PIN. Try again.
          </span>
        )}
      </div>

      {/* Keypad */}
      <div className="w-full max-w-xs space-y-4 pb-8">
        <div className="grid grid-cols-3 gap-4 text-center">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
            <button
              key={digit}
              onClick={() => handleKeyPress(digit)}
              className="w-16 h-16 rounded-full bg-[#262320] hover:bg-[#3A3530] text-xl font-bold mx-auto flex items-center justify-center transition-all active:scale-95 text-[#FAF9F6] border border-[#3A3530]"
            >
              {digit}
            </button>
          ))}
          <div className="w-16 h-16"></div>
          <button
            onClick={() => handleKeyPress("0")}
            className="w-16 h-16 rounded-full bg-[#262320] hover:bg-[#3A3530] text-xl font-bold mx-auto flex items-center justify-center transition-all active:scale-95 text-[#FAF9F6] border border-[#3A3530]"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="w-16 h-16 rounded-full bg-[#262320]/50 hover:bg-[#262320] text-[#A8A29E] mx-auto flex items-center justify-center transition-all active:scale-95 border border-[#3A3530]"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center pt-2">
          <span className="text-[10px] text-[#A8A29E] flex items-center justify-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C05E41]" />
            <span>Encrypted Private Storage</span>
          </span>
        </div>
      </div>
    </div>
  );
};
