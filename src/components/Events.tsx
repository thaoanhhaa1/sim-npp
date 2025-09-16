import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  Clock,
  Users,
  MapPin,
  Eye,
  Edit,
  Trash2,
  MoreVertical
} from 'lucide-react';

const Events: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  const events = [
    {
      id: 1,
      title: 'Formation Flying Training',
      description: 'Huấn luyện bay đội hình cơ bản cho các phi công mới',
      date: '2025-01-20',
      time: '14:00',
      duration: '2 giờ',
      type: 'training',
      location: 'Virtual Airspace Alpha',
      participants: 12,
      maxParticipants: 15,
      instructor: 'Phạm Thu Hà',
      status: 'upcoming'
    },
    {
      id: 2,
      title: 'Combat Mission: Desert Storm',
      description: 'Nhiệm vụ tác chiến mô phỏng tại khu vực sa mạc',
      date: '2025-01-22',
      time: '20:00',
      duration: '3 giờ',
      type: 'mission',
      location: 'Middle East Theater',
      participants: 8,
      maxParticipants: 10,
      instructor: 'Nguyễn Minh Hoàng',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'Weekly Squadron Meeting',
      description: 'Họp đoàn hàng tuần thảo luận kế hoạch và tình hình',
      date: '2025-01-25',
      time: '19:00',
      duration: '1 giờ',
      type: 'meeting',
      location: 'Discord Voice Channel',
      participants: 25,
      maxParticipants: 30,
      instructor: 'Nguyễn Minh Hoàng',
      status: 'upcoming'
    },
    {
      id: 4,
      title: 'Air Show Practice',
      description: 'Luyện tập cho buổi biểu diễn hàng không sắp tới',
      date: '2025-01-18',
      time: '16:00',
      duration: '2.5 giờ',
      type: 'practice',
      location: 'Demonstration Airfield',
      participants: 6,
      maxParticipants: 8,
      instructor: 'Lê Văn Nam',
      status: 'completed'
    },
    {
      id: 5,
      title: 'Night Operations Training',
      description: 'Huấn luyện tác chiến ban đêm và sử dụng thiết bị NVG',
      date: '2025-01-16',
      time: '21:00',
      duration: '2 giờ',
      type: 'training',
      location: 'Night Training Zone',
      participants: 10,
      maxParticipants: 12,
      instructor: 'Phạm Thu Hà',
      status: 'completed'
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || event.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getTypeLabel = (type: string) => {
    const labels = {
      training: 'Huấn luyện',
      mission: 'Nhiệm vụ',
      meeting: 'Họp đoàn',
      practice: 'Luyện tập'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      training: 'bg-blue-100 text-blue-800',
      mission: 'bg-red-100 text-red-800',
      meeting: 'bg-green-100 text-green-800',
      practice: 'bg-yellow-100 text-yellow-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status: string) => {
    const colors = {
      upcoming: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      upcoming: 'Sắp diễn ra',
      completed: 'Hoàn thành',
      cancelled: 'Đã hủy'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      weekday: 'long'
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sự Kiện</h1>
          <p className="text-gray-600 mt-1">Quản lý các hoạt động và sự kiện đoàn</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
          <Plus className="w-4 h-4" />
          Tạo Sự Kiện Mới
        </button>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm sự kiện..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả loại</option>
              <option value="training">Huấn luyện</option>
              <option value="mission">Nhiệm vụ</option>
              <option value="meeting">Họp đoàn</option>
              <option value="practice">Luyện tập</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
              <Filter className="w-4 h-4" />
              Lọc
            </button>
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map(event => (
          <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{event.title}</h3>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(event.type)}`}>
                    {getTypeLabel(event.type)}
                  </span>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(event.status)}`}>
                    {getStatusLabel(event.status)}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{event.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Eye className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Edit className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <div>
                  <p className="text-sm font-medium">{formatDate(event.date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <div>
                  <p className="text-sm">{event.time} ({event.duration})</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <div>
                  <p className="text-sm">{event.participants}/{event.maxParticipants} người</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <div>
                  <p className="text-sm truncate">{event.location}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600">
                <span>Hướng dẫn: </span>
                <span className="font-medium text-gray-900">{event.instructor}</span>
              </div>
              <div className="flex items-center gap-2">
                {event.status === 'upcoming' && (
                  <>
                    <button className="px-3 py-1.5 text-sm bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors">
                      Tham gia
                    </button>
                    <button className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors">
                      Xem chi tiết
                    </button>
                  </>
                )}
                {event.status === 'completed' && (
                  <button className="px-3 py-1.5 text-sm bg-green-100 hover:bg-green-200 text-green-800 rounded-lg transition-colors">
                    Xem báo cáo
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy sự kiện</h3>
          <p className="text-gray-600">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}
    </div>
  );
};

export default Events;