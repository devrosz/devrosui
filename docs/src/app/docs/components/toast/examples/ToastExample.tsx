"use client"

import React from "react"
import { JSX } from "react"
import { Toast, Button } from "@devrosui/react"
import { FaCheck } from "react-icons/fa6"
import "./toastexample.css"

type Position = "bottom-left" | "bottom" | "bottom-right" | "top-left" | "top" | "top-right"

type ToastExampleProps = {
    position?: Position,
    duration?: number | null,
    children: string
}

// Wrapper of the Toast component with a predefined child.
export default function ToastExample({
    position = "bottom",
    duration = 3,
    children
}: ToastExampleProps): JSX.Element {
    const [open, setOpen] = React.useState<boolean>(false)

    // Shows toast
    function toggleOpen(): void {
        setOpen(true)
    }

    // Hides toast
    function toggleClose(): void {
        setOpen(false)
    }
    
    return (
        <div className="toast-example-container">
            <Button onClick={toggleOpen}>{children}</Button>
            <Toast isOpen={open} toggleClose={toggleClose} duration={duration} position={position}>
                <div className="toast-example">
                    <FaCheck />
                    <div>
                        <h6>File succesfully uploaded</h6>
                        <small>Tap on the icon to preview it</small>
                    </div>
                    <Button variant="tertiary" onClick={toggleClose}>
                        Dismiss
                    </Button>
                </div>
            </Toast>
        </div>
    )
}