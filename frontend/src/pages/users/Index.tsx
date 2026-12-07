import { useState } from "react"
import { useList } from "@/hooks/useList"
import { ListHeader } from "@/components/list-header"
import { ListTable, type Column } from "@/components/list-table"
import { BaseForm } from "@/components/forms/BaseForm"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { User, UserType } from "@/types/user"

const ORDER = encodeURIComponent(JSON.stringify({ createdAt: 'desc' }))

interface NewUser {
  email?: string
  password?: string
  userType?: UserType
}

export default function UsersPage() {
  const { items, isLoading, error, handleCreate } = useList<User>({
    fetchUrl: `/user?pageSize=100&order=${ORDER}`,
    entityName: 'usuários',
  })
  const [isFormOpen, setIsFormOpen] = useState(false)

  const columns: Column<User>[] = [
    { key: 'email', label: 'Email' },
    { key: 'userType', label: 'Tipo', render: (value) => (value === 'ADMIN' ? 'Administrador' : 'Usuário') },
    { key: 'createdAt', label: 'Cadastrado em', render: (value) => new Date(value).toLocaleString('pt-BR') },
  ]

  return (
    <>
      <ListHeader title="Usuários" onCreate={() => setIsFormOpen(true)} newButtonLabel="Novo usuário" />
      <ListTable<User>
        columns={columns}
        items={items}
        isLoading={isLoading}
        error={error}
        emptyMessage="Nenhum usuário cadastrado"
        itemKey="id"
      />
      {/* Admin cria usuários mesmo com o cadastro público desligado (POST /user) */}
      <BaseForm<NewUser>
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Novo usuário"
        onSubmit={(data) => handleCreate({ userType: 'USER', ...data } as unknown as User, '/user', 'Usuário criado')}
      >
        {(data, setData) => (
          <>
            <div className="space-y-2">
              <Label htmlFor="new-user-email">Email</Label>
              <Input
                id="new-user-email"
                type="email"
                required
                value={data.email ?? ''}
                onChange={(e) => setData({ ...data, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-user-password">Senha inicial</Label>
              <Input
                id="new-user-password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={data.password ?? ''}
                onChange={(e) => setData({ ...data, password: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Tipo</Label>
              <Select value={data.userType ?? 'USER'} onValueChange={(value) => setData({ ...data, userType: value as UserType })}>
                <SelectTrigger className="w-full" aria-label="Tipo">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USER">Usuário</SelectItem>
                  <SelectItem value="ADMIN">Administrador</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}
      </BaseForm>
    </>
  )
}
