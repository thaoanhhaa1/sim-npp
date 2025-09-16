import React from 'react';
import { 
  Calendar,
  Users,
  Clock,
  TrendingUp,
  Bell,
  ChevronRight,
  Activity,
  MapPin
} from 'lucide-react';
import StatCard from './ui/StatCard';
import EventCard from './ui/EventCard';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Sự Kiện Tháng Này',
      value: '24',
      change: '+12%',
      trending: 'up' as const,
      icon: Calendar,
      color: 'blue'
    },
    {
      title: 'Thành Viên Hoạt Động',
      value: '148',
      change: '+5%',
      trending: 'up' as const,
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Giờ Sim Tuần Này',
      value: '127',
      change: '-3%',
      trending: 'down' as const,
      icon: Clock,
      color: 'orange'
    },
    {
      title: 'Tỷ Lệ Tham Gia',
      value: '89%',
      change: '+7%',
      trending: 'up' as const,
      icon: TrendingUp,
      color: 'green'
    }
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Training Session - Formation Flying',
      date: '2025-01-20',
      time: '14:00',
      type: 'training',
      participants: 12,
      location: 'Virtual Airspace Alpha'
    },
    {
      id: 2,
      title: 'Combat Mission - Desert Storm',
      date: '2025-01-22',
      time: '20:00',
      type: 'mission',
      participants: 8,
      location: 'Middle East Theater'
    },
    {
      id: 3,
      title: 'Weekly Squadron Meeting',
      date: '2025-01-25',
      time: '19:00',
      type: 'meeting',
      participants: 25,
      location: 'Discord Voice Channel'
    },
    {
      id: 4,
      title: 'Air Show Practice',
      date: '2025-01-28',
      time: '16:00',
      type: 'practice',
      participants: 6,
      location: 'Demonstration Airfield'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Nguyễn Minh Hoàng tham gia sự kiện "Night Training"',
      time: '2 phút trước',
      type: 'join'
    },
    {
      id: 2,
      action: 'Sự kiện "Formation Practice" đã được tạo',
      time: '15 phút trước',
      type: 'create'
    },
    {
      id: 3,
      action: 'Lê Văn Nam đã cập nhật thông tin cá nhân',
      time: '1 giờ trước',
      type: 'update'
    },
    {
      id: 4,
      action: 'Trần Đức Anh rời khỏi sự kiện "Combat Exercise"',
      time: '2 giờ trước',
      type: 'leave'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Tổng quan hoạt động của đoàn</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow">
            <Bell className="w-5 h-5 text-gray-600" />
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
            Tạo Sự Kiện Mới
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Sự Kiện Sắp Tới</h2>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
                  Xem tất cả
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {upcomingEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Hoạt Động Gần Đây</h2>
            </div>
            <div className="p-6 space-y-4">
              {recentActivities.map(activity => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'join' ? 'bg-green-100' :
                    activity.type === 'create' ? 'bg-blue-100' :
                    activity.type === 'update' ? 'bg-yellow-100' :
                    'bg-red-100'
                  }`}>
                    <Activity className={`w-4 h-4 ${
                      activity.type === 'join' ? 'text-green-600' :
                      activity.type === 'create' ? 'text-blue-600' :
                      activity.type === 'update' ? 'text-yellow-600' :
                      'text-red-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-4">Thao Tác Nhanh</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Calendar className="w-5 h-5" />
                <span>Tạo Sự Kiện</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <Users className="w-5 h-5" />
                <span>Thêm Thành Viên</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <MapPin className="w-5 h-5" />
                <span>Tạo Nhiệm Vụ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;