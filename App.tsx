
import React, { useState, useEffect } from 'react';
import { TabType, ChatGroup, User, Task, Message } from './types';
import ChatList from './components/ChatList';
import TaskView from './components/TaskView';
import ChatInterface from './components/ChatInterface';
import Login from './components/Login';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('chats');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [messagesStore, setMessagesStore] = useState<Record<string, Message[]>>({});
  const [users, setUsers] = useState<User[]>([]);
  const [groups, setGroups] = useState<ChatGroup[]>([
    { 
      id: 'main-arkan', 
      name: 'مجموعة أركان الرسمية', 
      memberIds: [], 
      lastActive: new Date(), 
      isGroup: true, 
      lastMessage: 'مرحباً بكم في منصة أركان', 
      createdBy: 'system' 
    }
  ]);

  const selectedGroup = groups.find(g => g.id === selectedChatId);

  const handleLogin = (username: string) => {
    const newUser: User = {
      id: 'u-' + Date.now(),
      name: username,
      avatar: '',
      status: 'online'
    };
    setCurrentUser(newUser);
    setUsers(prev => [...prev, newUser]);
  };

  const handleSendMessage = (groupId: string, msg: Message) => {
    setMessagesStore(prev => ({
      ...prev,
      [groupId]: [...(prev[groupId] || []), msg]
    }));
    setGroups(prev => prev.map(g => 
      g.id === groupId ? { ...g, lastMessage: msg.text || 'مرفق وسائط', lastActive: new Date() } : g
    ));
  };

  const handleAddTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = { ...taskData, id: 't' + Date.now() };
    setTasks(prev => [newTask, ...prev]);
    addNotification(`مهمة جديدة: ${newTask.title}`);
  };

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev]);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col bg-white shadow-2xl overflow-hidden relative border-x border-zinc-800">
      <header className="bg-black p-4 flex items-center justify-between border-b border-[#C5911B]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#C5911B] rounded flex items-center justify-center font-black text-black">A</div>
          <h1 className="text-[#C5911B] font-black text-xl tracking-tighter">ARKAN</h1>
        </div>
        <div className="text-white text-[10px] font-bold opacity-50 uppercase tracking-widest">Team Connect</div>
      </header>

      <main className="flex-1 overflow-hidden relative bg-[#f0f2f5]">
        {activeTab === 'chats' && (
          <ChatList 
            groups={groups} 
            users={users.filter(u => u.id !== currentUser.id)} 
            onSelectChat={setSelectedChatId} 
            onCreateGroup={(name, members) => {
              const newG = { id: 'g'+Date.now(), name, memberIds: members, lastActive: new Date(), isGroup: true, createdBy: currentUser.id };
              setGroups([newG, ...groups]);
            }} 
          />
        )}
        {activeTab === 'tasks' && (
          <TaskView 
            tasks={tasks} 
            users={users} 
            onAddTask={handleAddTask}
            onDeleteTask={(id) => setTasks(tasks.filter(t => t.id !== id))}
            onToggleStatus={(id) => setTasks(tasks.map(t => t.id === id ? {...t, status: t.status === 'completed' ? 'pending' : 'completed'} : t))}
            onUpdateProgress={(id, p) => setTasks(tasks.map(t => t.id === id ? {...t, progress: p} : t))}
          />
        )}
        {activeTab === 'team' && (
          <div className="p-6 h-full overflow-y-auto bg-white">
            <h2 className="text-2xl font-black mb-6 text-black border-b-2 border-[#C5911B] inline-block">أعضاء الفريق</h2>
            <div className="space-y-4">
              {users.map(u => (
                <div key={u.id} className="flex items-center gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div className="w-12 h-12 bg-black text-[#C5911B] rounded-full flex items-center justify-center font-black text-xl">
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-black">{u.name}</h3>
                    <span className="text-xs text-green-600 font-bold">● متصل الآن</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'notifications' && (
          <div className="p-6 h-full overflow-y-auto bg-white">
            <h2 className="text-2xl font-black mb-6 text-black border-b-2 border-[#C5911B] inline-block">التنبيهات</h2>
            {notifications.length === 0 ? (
              <p className="text-center text-zinc-400 py-20 font-bold">لا توجد تنبيهات جديدة</p>
            ) : (
              <div className="space-y-3">
                {notifications.map((n, i) => (
                  <div key={i} className="p-4 bg-zinc-50 border-r-4 border-[#C5911B] rounded shadow-sm text-sm font-bold text-black">
                    {n}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <nav className="h-20 bg-black border-t border-[#C5911B]/20 flex justify-around items-center px-2">
        <NavBtn active={activeTab === 'chats'} label="دردشة" icon="💬" onClick={() => setActiveTab('chats')} />
        <NavBtn active={activeTab === 'tasks'} label="مهام" icon="📋" onClick={() => setActiveTab('tasks')} />
        <NavBtn active={activeTab === 'team'} label="فريقنا" icon="👥" onClick={() => setActiveTab('team')} />
        <NavBtn active={activeTab === 'notifications'} label="تنبيه" icon="🔔" onClick={() => setActiveTab('notifications')} />
      </nav>

      {selectedChatId && selectedGroup && (
        <ChatInterface 
          group={selectedGroup} 
          currentUser={currentUser} 
          messages={messagesStore[selectedChatId] || []}
          onBack={() => setSelectedChatId(null)}
          onSendMessage={handleSendMessage}
        />
      )}
    </div>
  );
};

const NavBtn: React.FC<{active: boolean, label: string, icon: string, onClick: () => void}> = ({active, label, icon, onClick}) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'scale-110' : 'opacity-40 grayscale'}`}>
    <span className="text-2xl">{icon}</span>
    <span className={`text-[10px] font-black ${active ? 'text-[#C5911B]' : 'text-white'}`}>{label}</span>
  </button>
);

export default App;
