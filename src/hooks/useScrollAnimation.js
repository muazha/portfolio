import { useState, useEffect } from "react";

export default function useScrollAnimation(ref, thresholdValue = 0.6) {
    const [animateScrollSection, setAnimateScrollSection] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setAnimateScrollSection(true);
                observer.unobserve(entry.target)
            }
        },
            {
                threshold: thresholdValue,
            }
        );
        if (ref.current) {
            observer.observe(ref.current)
        };

        return () => observer.disconnect();

    }, [ref]);

    return animateScrollSection;
}