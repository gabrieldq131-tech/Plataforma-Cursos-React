import { useEffect, useState } from "react";
import type { IUsuario } from "../../models/usuario.model";
import { usuarioSchema } from "../../models/usuario.model";
import { usuariosService } from "../../services/usuario.service";
import { UsuarioForm } from "./UsuarioForm";
import { UsuarioTable } from "./UsuarioTable";

export const UsuarioPages = () => {
  const [usuario, setUsuario] = useState<IUsuario | null>(null);
  const [listaUsuarios, setListaUsuarios] = useState<IUsuario[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const carregarUsuarios = async () => {
    try {
      const usuarios = await usuariosService.findAll();
      setListaUsuarios(usuarios);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    }
  };

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const validarUsuario = (usuario: IUsuario): IUsuario | null => {
    setErrors({});
    const result = usuarioSchema.safeParse(usuario);

    if (!result.success) {
      const errorsFormatados: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          errorsFormatados[err.path[0] as string] = err.message;
        }
      });
      setErrors(errorsFormatados);
      return null;
    }

    return result.data;
  };

  const isEdicao = (usuario: IUsuario): boolean => {
    return Boolean(usuario.id && usuario.id.trim() !== '');
  };

  const limparFormulario = () => {
    setUsuario(null);
    setErrors({});
    setKeyReiniciar(prev => prev + 1);
  };

  const handleCreate = async (usuario: IUsuario) => {
    try {
      const { ...dadosNovoUsuario } = usuario;
      const novoUsuario = await usuariosService.create(dadosNovoUsuario as IUsuario);
      setListaUsuarios((listaAtual) => [...listaAtual, novoUsuario]);
      limparFormulario();
    } catch (error) {
      console.error("Erro ao criar usuário:", error);
    }
  };

  const handleUpdate = async (usuario: IUsuario) => {
    try {
      await usuariosService.update(usuario.id!, usuario);
      setListaUsuarios((listaAtual) =>
        listaAtual.map((u) => (u.id === usuario.id ? usuario : u))
      );
      limparFormulario();
    } catch (error) {
      console.error("Erro ao atualizar usuário:", error);
    }
  };

  const handleSave = (usuario: IUsuario) => {
    const usuarioValidado = validarUsuario(usuario);
    if (!usuarioValidado) {
      return;
    }
    if (isEdicao(usuarioValidado)) {
      handleUpdate(usuarioValidado);
    } else {
      handleCreate(usuarioValidado);
    }
  };

  const handleCancel = () => {
    limparFormulario();
  };

  const handleEdit = (usuario: IUsuario) => {
    setUsuario(usuario);
    setErrors({});
  };

  const handleDelete = async (usuarioId: string) => {
    try {
      await usuariosService.delete(usuarioId);
      setListaUsuarios((listaAtual) => listaAtual.filter((u) => u.id !== usuarioId));
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
    }
  };

  return (
    <>
      <div className="row m-4 border-bottom">
        <h4>Usuários</h4>
      </div>

      <div className="container row m-4">
        <div className="col-12 col-md-6 col-lg-6">
          <UsuarioForm
            key={usuario ? usuario.id : `new-${keyReiniciar}`}
            usuario={usuario}
            onSave={handleSave}
            onCancel={handleCancel}
            errors={errors}
          />
        </div>

        <div className="col-12 col-md-6 col-lg-6">
          <hr />
          <UsuarioTable
            usuarios={listaUsuarios}
            onEdit={handleEdit}
            onDelete={handleDelete}
            usuarioEmEdicao={usuario}
          />
        </div>
      </div>
    </>
  );
};
