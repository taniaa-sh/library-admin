"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";

export default function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const [isScrollable, setIsScrollable] = useState(false);

    useEffect(() => {
        const checkScrollable = () => {
            setIsScrollable(
                document.body.scrollHeight > window.innerHeight
            );
        };

        checkScrollable();

        window.addEventListener("resize", checkScrollable);

        return () => window.removeEventListener("resize", checkScrollable);
    }, []);

    if (!isScrollable) return null;

    return (
        <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-[4px] origin-left z-[9999] bg-primary-admin dark:bg-[#4b5bcf]"
        />
    );
}