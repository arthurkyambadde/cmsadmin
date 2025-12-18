import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUserApi } from '../../mocks/mockUserApi.js';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { Select } from '../../components/common/Select.jsx';
import { Table } from '../../components/common/Table.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { Modal } from '../../components/common/Modal.jsx';
import { PermissionGate } from '../../components/common/PermissionGate.jsx';
import { STRINGS } from '../../constants/strings.js';
import { PERMISSIONS, ROLES, ROLE_NAMES } from '../../constants/permissions.js';
import { ROUTES, buildRoute } from '../../constants/routes.js';
import './UserListPage.css';

export const UserListPage = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: null });

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, searchTerm, roleFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await mockUserApi.getAll();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (roleFilter) {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  };

  const handleDelete = async () => {
    try {
      await mockUserApi.delete(deleteModal.userId);
      setDeleteModal({ isOpen: false, userId: null });
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      alert(error.message);
    }
  };

  const getRoleBadgeVariant = (role) => {
    switch (role) {
      case ROLES.SUPER_ADMIN:
        return 'danger';
      case ROLES.ADMIN:
        return 'warning';
      case ROLES.EDITOR:
        return 'info';
      case ROLES.VIEWER:
        return 'default';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      header: STRINGS.TABLE_NAME,
      field: 'name',
      width: '25%',
    },
    {
      header: STRINGS.TABLE_EMAIL,
      field: 'email',
      width: '30%',
    },
    {
      header: STRINGS.TABLE_ROLE,
      field: 'role',
      width: '20%',
      render: (row) => (
        <Badge variant={getRoleBadgeVariant(row.role)}>
          {ROLE_NAMES[row.role]}
        </Badge>
      ),
    },
    {
      header: STRINGS.USER_STATUS_LABEL,
      field: 'status',
      width: '10%',
      render: (row) => (
        <Badge variant={row.status === 'active' ? 'success' : 'default'}>
          {row.status}
        </Badge>
      ),
    },
    {
      header: STRINGS.TABLE_ACTIONS,
      width: '15%',
      render: (row) => (
        <div className="action-buttons-inline">
          <PermissionGate permission={PERMISSIONS.USERS_UPDATE}>
            <Button
              size="small"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                navigate(buildRoute.userEdit(row.id));
              }}
            >
              {STRINGS.ACTION_EDIT}
            </Button>
          </PermissionGate>

          <PermissionGate permission={PERMISSIONS.USERS_DELETE}>
            <Button
              size="small"
              variant="danger"
              onClick={(e) => {
                e.stopPropagation();
                setDeleteModal({ isOpen: true, userId: row.id });
              }}
            >
              {STRINGS.ACTION_DELETE}
            </Button>
          </PermissionGate>
        </div>
      ),
    },
  ];

  if (loading) {
    return <div className="page-loading">{STRINGS.LOADING}</div>;
  }

  return (
    <div className="user-list-page">
      <div className="page-header">
        <h1>{STRINGS.USERS_TITLE}</h1>
        <PermissionGate permission={PERMISSIONS.USERS_CREATE}>
          <Button onClick={() => navigate(ROUTES.USER_CREATE)}>
            {STRINGS.USER_CREATE}
          </Button>
        </PermissionGate>
      </div>

      <div className="page-filters">
        <Input
          placeholder={STRINGS.USER_SEARCH_PLACEHOLDER}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <Select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          options={[
            { value: '', label: STRINGS.FILTER_ALL },
            { value: ROLES.SUPER_ADMIN, label: ROLE_NAMES[ROLES.SUPER_ADMIN] },
            { value: ROLES.ADMIN, label: ROLE_NAMES[ROLES.ADMIN] },
            { value: ROLES.EDITOR, label: ROLE_NAMES[ROLES.EDITOR] },
            { value: ROLES.VIEWER, label: ROLE_NAMES[ROLES.VIEWER] },
          ]}
        />
      </div>

      <Table
        columns={columns}
        data={filteredUsers}
        onRowClick={(row) => navigate(buildRoute.userEdit(row.id))}
      />

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, userId: null })}
        title={STRINGS.USER_DELETE}
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleteModal({ isOpen: false, userId: null })}>
              {STRINGS.ACTION_CANCEL}
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              {STRINGS.ACTION_DELETE}
            </Button>
          </>
        }
      >
        <p>{STRINGS.CONFIRM_DELETE}</p>
      </Modal>
    </div>
  );
};
