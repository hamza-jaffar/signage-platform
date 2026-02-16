"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Copy } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface Props {
    code: string | null
    open: boolean
    onOpenChange: (open: boolean) => void
}

export default function ShowCodeModal({ code, open, onOpenChange }: Props) {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        if (!code) return
        await navigator.clipboard.writeText(code)
        setCopied(true)
        toast.success("Code copied")
        setTimeout(() => setCopied(false), 2000)
    }

    const digits = code?.split("") || []

    // Split into 2 rows (5 digits each)
    const firstRow = digits.slice(0, 5)
    const secondRow = digits.slice(5)

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md rounded-2xl px-8 py-6">
                <DialogHeader>
                    <DialogTitle className="text-center text-xl font-semibold">
                        Pairing Code
                    </DialogTitle>
                </DialogHeader>

                {/* OTP Grid */}
                <div className="flex flex-col items-center gap-3 py-6">

                    {/* Row 1 */}
                    <div className="flex gap-3">
                        {firstRow.map((digit, index) => (
                            <DigitBox key={index} value={digit} />
                        ))}
                    </div>

                    {/* Row 2 */}
                    <div className="flex gap-3">
                        {secondRow.map((digit, index) => (
                            <DigitBox key={index} value={digit} />
                        ))}
                    </div>

                </div>

                <p className="text-center text-sm text-muted-foreground mb-4">
                    Enter this code on the device to complete pairing.
                </p>

                <DialogFooter className="flex justify-center">
                    <Button
                        variant="outline"
                        onClick={handleCopy}
                        className="gap-2"
                    >
                        <Copy size={16} />
                        {copied ? "Copied" : "Copy Code"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

/* Extracted Digit Component */
function DigitBox({ value }: { value: string }) {
    return (
        <div
            className="
                w-12 h-14
                flex items-center justify-center
                text-2xl font-semibold
                border rounded-xl
                bg-muted
                shadow-sm
                transition
                hover:scale-105
            "
        >
            {value}
        </div>
    )
}
