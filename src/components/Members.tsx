import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical,
  User,
  Mail,
  Phone,
  Shield,
  Star,
  Clock
} from 'lucide-react';

const Members: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  const members = [
    {
      id: 1,
      name: 'Nguyễn Minh Hoàng',
      email: 'hoang.nm@doanbay.com',
      phone: '0901234567',
      role: 'leader',
      rank: 'Squadron Leader',
      joinDate: '2023-01-15',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 245,
      missionsCompleted: 38
    },
    {
      id: 2,
      name: 'Lê Văn Nam',
      email: 'nam.lv@doanbay.com',
      phone: '0912345678',
      role: 'pilot',
      rank: 'Flight Lieutenant',
      joinDate: '2023-03-20',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 189,
      missionsCompleted: 25
    },
    {
      id: 3,
      name: 'Trần Đức Anh',
      email: 'anh.td@doanbay.com',
      phone: '0923456789',
      role: 'pilot',
      rank: 'Flying Officer',
      joinDate: '2023-05-10',
      status: 'inactive',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 156,
      missionsCompleted: 19
    },
    {
      id: 4,
      name: 'Phạm Thu Hà',
      email: 'ha.pt@doanbay.com',
      phone: '0934567890',
      role: 'instructor',
      rank: 'Wing Commander',
      joinDate: '2022-11-08',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 312,
      missionsCompleted: 47
    },
    {
      id: 5,
      name: 'Vũ Công Minh',
      email: 'minh.vc@doanbay.com',
      phone: '0945678901',
      role: 'mechanic',
      rank: 'Technical Sergeant',
      joinDate: '2023-07-22',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 0,
      missionsCompleted: 0
    },
    {
      id: 6,
      name: 'Đỗ Thị Lan',
      email: 'lan.dt@doanbay.com',
      phone: '0956789012',
      role: 'pilot',
      rank: 'Pilot Officer',
      joinDate: '2023-09-15',
      status: 'active',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
      hoursFlown: 89,
      missionsCompleted: 12
    }
  ];

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterRole === 'all' || member.role === filterRole;
    return matchesSearch && matchesFilter;
  });

  const getRoleLabel = (role: string) => {
    const labels = {
      leader: 'Chỉ huy',
      pilot: 'Phi công',
      instructor: 'Huấn luyện viên',
      mechanic: 'Kỹ thuật viên'
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getRoleColor = (role: string) => {
    const colors = {
      leader: 'bg-purple-100 text-purple-800',
      pilot: 'bg-blue-100 text-blue-800',
      instructor: 'bg-green-100 text-green-800',
      mechanic: 'bg-orange-100 text-orange-800'
    };
    return colors[role as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    return status === 'active' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-red-100 text-red-800';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Thành Viên</h1>
          <p className="text-gray-600 mt-1">Quản lý thành viên đoàn bay</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
          <Plus className="w-4 h-4" />
          Thêm Thành Viên
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm thành viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả vai trò</option>
              <option value="leader">Chỉ huy</option>
              <option value="pilot">Phi công</option>
              <option value="instructor">Huấn luyện viên</option>
              <option value="mechanic">Kỹ thuật viên</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
              <Filter className="w-4 h-4" />
              Lọc
            </button>
          </div>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map(member => (
          <div key={member.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-sm text-gray-600">{member.rank}</p>
                  </div>
                </div>
                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{member.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>Tham gia: {new Date(member.joinDate).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(member.role)}`}>
                  {getRoleLabel(member.role)}
                </span>
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(member.status)}`}>
                  {member.status === 'active' ? 'Hoạt động' : 'Không hoạt động'}
                </span>
              </div>

              {member.role !== 'mechanic' && (
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-gray-600 mb-1">
                      <Clock className="w-4 h-4" />
                      Giờ bay
                    </div>
                    <p className="text-lg font-semibold text-gray-900">{member.hoursFlown}h</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-sm text-gray-600 mb-1">
                      <Star className="w-4 h-4" />
                      Nhiệm vụ
                    </div>
                    <p className="text-lg font-semibold text-gray-900">{member.missionsCompleted}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy thành viên</h3>
          <p className="text-gray-600">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}
    </div>
  );
};

export default Members;