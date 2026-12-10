"use client"

import React from "react"
import { JSX, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import "./toast.css"

// isOpen: represents a boolean value indicating whether the toast is currently visible or not.
// toggleClose: callback function that lets the toast disappear.
// activeTime: time after rendering toast until the toast disappears automatically.
// if 'null', the toast stays on the screen until the user manually dismisses it.
// position: position of the toast on the screen.
// children: element that needs to be rendered as a toast.
type ToastProps = {
    isOpen: boolean,
    toggleClose: () => void,
    activeTime?: null | number,
    position?: "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right"
    children: JSX.Element
}

// Wrapper for a container that you want to display as a toast.
export default function Toast({
    isOpen,
    toggleClose,
    activeTime=3,
    position="bottom",
    children
}: ToastProps) {

    // Automatically closes toast.
    React.useEffect(() => {
        if (isOpen && activeTime) {
            setTimeout(() => {
                toggleClose()
            }, activeTime * 1000)
        }
    }, [isOpen])

    const isLeft = position.includes("left")
    const isRight = position.includes("right")
    const isBottom = position.includes("bottom")
    const isTop = !isBottom

    return (
        <section className="toast-overlay" 
            style={
                !isLeft && !isRight 
                ? {justifyContent: "center"} 
                : {}
            }
        >
            <AnimatePresence>
                {isOpen ? (   
                    <motion.div 
                        className="toast-content"
                        style={{
                            bottom: isBottom ? "25px" : "auto",
                            top: isTop ? "25px" : "auto",
                            left: isLeft && !isRight ? "25px" : "auto",
                            right: !isLeft && isRight ? "25px" : "auto"
                        }}
                        initial={{
                            opacity: 0,
                            x: isLeft ? -50 : isRight ? 50 : 0,
                            y: isTop && !isLeft && !isRight? -50 : isBottom && !isLeft && !isRight ? 50 : 0
                        }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: 0
                        }}
                        exit={{
                            opacity: 0,
                            x: isLeft ? -50 : isRight ? 50 : 0,
                            y: isTop && !isLeft && !isRight ? -50 : isBottom && !isLeft && !isRight ? 50 : 0
                        }}
                    >
                        {children}
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </section>
    )
}