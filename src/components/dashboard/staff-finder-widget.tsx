import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { teachers, Teacher } from "@/lib/data";
import { MapPin } from "lucide-react";

const statusVariant: { [key in Teacher["status"]]: "default" | "secondary" | "destructive" | "outline" } = {
  "In Class": "default",
  "In Office": "secondary",
  "Lab Duty": "outline",
  "Unavailable": "destructive",
};

export function StaffFinderWidget() {
  return (
    <Card id="staff">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <MapPin className="w-6 h-6" /> Find Staff
        </CardTitle>
        <CardDescription>Real-time status of faculty on campus.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Teacher</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={teacher.avatar} alt={teacher.name} data-ai-hint="person portrait" />
                      <AvatarFallback>{teacher.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{teacher.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {teacher.subject}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[teacher.status]}>{teacher.status}</Badge>
                </TableCell>
                <TableCell>{teacher.location}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
