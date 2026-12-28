import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ExtendedUser } from "../../next-auth";
import { Badge } from "@/components/ui/badge";

interface UserInfoProps {
    user?: ExtendedUser;
    label: string;
};

const UserInfo = ({ user, label }: UserInfoProps) => {

    const fields = [
        { title: "ID", value: user?.id },
        { title: "Name", value: user?.name },
        { title: "Email", value: user?.email },
        { title: "Role", value: user?.role }
    ];

    return (
        <Card className="w-[600px] shadow-md">
            <CardHeader>
                <p className="text-2xl font-semibold text-center">
                    {label}
                </p>
            </CardHeader>

            <CardContent className="space-y-4">
                {fields.map(({ title, value }) => (
                    <div key={title} className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                        <p className="text-sm font-medium">{title}</p>

                        <p className="truncate text-xs max-w-[180px] font-mono p-1 bg-muted text-foreground rounded-md">
                            {value}
                        </p>
                    </div>
                ))}

                <div className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                    <p className="text-sm font-medium">Two Factor Authentication</p>

                    <Badge variant={user?.isTwoFactorEnabled ? "success" : "destructive"}>
                        {user?.isTwoFactorEnabled ? "ON" : "OFF"}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    )
};

export default UserInfo;