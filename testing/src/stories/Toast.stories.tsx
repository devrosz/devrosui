import React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useArgs } from "storybook/internal/preview-api"
import { Toast } from "@devrosui/react"
import "@devrosui/react/style.css"

const meta = {
    title: "Toast",
    component: Toast,
    parameters: {
        layout: "centered"
    }
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

const toastContentStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
    borderRadius: "1rem",
    color: "#F8F8FF",
    backgroundColor: "#090909",
    padding: "0.5rem"
}

export const ToastDev: Story = {
    args: {
        open: false,
        toggle: () => {},
        children: <p>emtpy</p>
    },
    render: () => {
        const [{open,}, updateArgs] = useArgs()

        function handleToggle(): void {
            updateArgs({open: !open})
        }

        return (
            <React.Fragment>
                <button onClick={handleToggle}>Show toggle</button>
                <Toast open={open} toggle={handleToggle}>
                    <div style={toastContentStyle}>
                        <h5>File succesfully uploaded</h5>
                        <button onClick={handleToggle}>Dismiss</button>
                    </div>
                </Toast>
            </React.Fragment>
        )
    }
}