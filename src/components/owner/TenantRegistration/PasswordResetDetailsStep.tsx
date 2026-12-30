"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notify, notifyApiError } from "@/lib/notify";
import { ResetTenantPassword } from "@/features/tenants/tenantApi";

interface Props {
    userId: number;
    onSuccess: () => void;
}

export default function PasswordResetDetailsStep({
    userId,
    onSuccess
}: Props) {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleClick = async () => {
        if (!password) return setMessage("Enter a new password.");
        if (password !== confirmPassword) return setMessage("Passwords do not match.");

        setLoading(true);
        setMessage("");

        try {
            // Change this URL to match your endpoint
            const response = await ResetTenantPassword(userId, { userpass: password })
            setPassword("");
            setConfirmPassword("");
            notify.success(response.message ?? "Password reset.")
            onSuccess();
        } catch (err) {
            notifyApiError(err, "Could not updated password")
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="grid gap-6 lg:grid-cols-2">

            <Card >
                <CardHeader><CardTitle>{"Password Reset"}</CardTitle></CardHeader>
                <CardContent className="flex flex-col w-1/2 space-y-3">
                    <div className="space-y-2">
                        <Label htmlFor="password">New password</Label>
                        <Input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm password</Label>
                        <Input
                            id="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    {message && <p role="status" className="text-sm text-destructive">{message}</p>}

                    <Button onClick={handleClick} disabled={loading} className="w-fit">
                        {loading ? "Resetting..." : "Reset password"}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}