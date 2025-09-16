import React from 'react';
import { Clock, Users, MapPin, Calendar } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'training' | 'mission' | 'meeting' | 'practice';
  participants: number;
  location: string;
}

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const typeColors = {
    training: 'bg-blue-100 text-blue-800',
    mission: 'bg-red-100 text-red-800',
    meeting: 'bg-green-100 text-green-800',
    practice: 'bg-yellow-100 text-yellow-800'
  };

  const typeLabels = {
    training: 'Huấn luyện',
    mission: 'Nhiệm vụ',
    meeting: 'Họp',
    practice: 'Luyện tập'
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  };

  return (
    <div className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 mb-2">{event.title}</h3>
          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${typeColors[event.type]}`}>
            {typeLabels[event.type]}
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4" />
          <span>{event.participants} người</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          <span className="truncate">{event.location}</span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;