import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";

type TimerProps = {
    expiresAt: string;
    onExpire?: () => void;
};

export default function Timer({ expiresAt, onExpire }: TimerProps) {
    const [timeLeft, setTimeLeft] = useState<string>("");

    useEffect(() => {
        const targetTime = new Date(expiresAt).getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const diff = targetTime - now;

            if (diff <= 0) {
                setTimeLeft("00:00:00");
                if (onExpire) onExpire();
                return;
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeLeft(
                `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
                    2,
                    "0"
                )}:${String(seconds).padStart(2, "0")}`
            );
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, [expiresAt, onExpire]);

    return (
        <Typography variant="body1" color="error" sx={{ fontWeight: "bold" }}>
            Time Left: {timeLeft}
        </Typography>
    );
}
