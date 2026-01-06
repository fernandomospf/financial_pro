import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Users, UserPlus, Crown, LogOut, Settings as SettingsIcon } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

interface GroupMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "member";
}

interface Group {
  id: string;
  name: string;
  description: string;
  members: GroupMember[];
}

const mockGroups: Group[] = [
  {
    id: "1",
    name: "Família Silva",
    description: "Finanças da família",
    members: [
      { id: "1", name: "João Silva", email: "joao@email.com", role: "owner" },
      { id: "2", name: "Maria Silva", email: "maria@email.com", role: "admin" },
      { id: "3", name: "Pedro Silva", email: "pedro@email.com", role: "member" },
    ],
  },
];

const GroupsPage = () => {
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [open, setOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [groupName, setGroupName] = useState("");
  const [groupDescription, setGroupDescription] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const { toast } = useToast();

  const handleCreateGroup = () => {
    if (!groupName) {
      toast({
        title: "Nome obrigatório",
        description: "Informe o nome do grupo.",
        variant: "destructive",
      });
      return;
    }

    const newGroup: Group = {
      id: Date.now().toString(),
      name: groupName,
      description: groupDescription,
      members: [
        { id: "current", name: "Você", email: "voce@email.com", role: "owner" },
      ],
    };

    setGroups([...groups, newGroup]);
    toast({
      title: "Grupo criado!",
      description: `${groupName} foi criado com sucesso.`,
    });

    setGroupName("");
    setGroupDescription("");
    setOpen(false);
  };

  const handleInvite = () => {
    if (!inviteEmail) {
      toast({
        title: "Email obrigatório",
        description: "Informe o email do convidado.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Convite enviado!",
      description: `Um convite foi enviado para ${inviteEmail}`,
    });

    setInviteEmail("");
    setInviteOpen(false);
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "owner":
        return "Proprietário";
      case "admin":
        return "Administrador";
      default:
        return "Membro";
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <AppLayout title="Grupos">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-foreground">Seus grupos</h2>
            <p className="text-sm text-muted-foreground">
              Gerencie finanças em família
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="hero" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Novo grupo
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar novo grupo</DialogTitle>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Nome do grupo
                  </label>
                  <Input
                    placeholder="Ex: Família Silva"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Descrição (opcional)
                  </label>
                  <Input
                    placeholder="Ex: Finanças da família"
                    value={groupDescription}
                    onChange={(e) => setGroupDescription(e.target.value)}
                  />
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full"
                  onClick={handleCreateGroup}
                >
                  Criar grupo
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Groups List */}
        <div className="space-y-4">
          {groups.length > 0 ? (
            groups.map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-bold text-foreground">
                            {group.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {group.members.length} membro
                            {group.members.length !== 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="soft"
                        size="sm"
                        onClick={() => {
                          setSelectedGroup(group);
                          setInviteOpen(true);
                        }}
                      >
                        <UserPlus className="w-4 h-4 mr-1" />
                        Convidar
                      </Button>
                    </div>

                    {/* Members */}
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Membros
                      </p>
                      <div className="space-y-2">
                        {group.members.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                          >
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {getInitials(member.name)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium text-foreground">
                                  {member.name}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {member.email}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {member.role === "owner" && (
                                <Crown className="w-4 h-4 text-accent" />
                              )}
                              <span className="text-xs text-muted-foreground">
                                {getRoleLabel(member.role)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <Card variant="flat" className="border border-dashed">
              <CardContent className="p-10 text-center">
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">
                  Nenhum grupo ainda
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Crie um grupo para compartilhar finanças com a família
                </p>
                <Button variant="soft" onClick={() => setOpen(true)}>
                  <Plus className="w-4 h-4 mr-1" />
                  Criar primeiro grupo
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Invite Dialog */}
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Convidar para {selectedGroup?.name}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Email do convidado
                </label>
                <Input
                  type="email"
                  placeholder="email@exemplo.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full"
                onClick={handleInvite}
              >
                Enviar convite
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default GroupsPage;
