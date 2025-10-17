
import React, { useState } from 'react';
import useAdminData from '../hooks/useAdminData';
import type { QuestTemplate } from '../types';
import Modal from './Modal';
import QuestTemplateForm from './QuestTemplateForm';
import Button from './Button';
import { PlusIcon, EditIcon, TrashIcon } from './Icons';

const QuestTemplates: React.FC = () => {
  const { quests, addQuest, updateQuest, deleteQuest, loading } = useAdminData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuest, setEditingQuest] = useState<QuestTemplate | null>(null);

  const handleOpenModalForCreate = () => {
    setEditingQuest(null);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (quest: QuestTemplate) => {
    setEditingQuest(quest);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingQuest(null);
  };
  
  const handleSaveQuest = async (questData: Omit<QuestTemplate, 'id'> | QuestTemplate) => {
    if ('id' in questData) {
      await updateQuest(questData);
    } else {
      await addQuest(questData);
    }
    handleCloseModal();
  };

  const handleDeleteQuest = async (questId: string) => {
    if(window.confirm('Are you sure you want to delete this quest template?')) {
      await deleteQuest(questId);
    }
  };

  const getStatColor = (stat: string) => {
    switch(stat) {
      case 'STRENGTH': return 'bg-red-500/20 text-red-300';
      case 'MIND': return 'bg-blue-500/20 text-blue-300';
      case 'SPIRIT': return 'bg-purple-500/20 text-purple-300';
      case 'WEALTH': return 'bg-green-500/20 text-green-300';
      case 'RELATIONSHIPS': return 'bg-pink-500/20 text-pink-300';
      default: return 'bg-gray-500/20 text-gray-300';
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Quest Templates</h2>
        <Button onClick={handleOpenModalForCreate}><PlusIcon className="w-5 h-5 mr-2" />Add New Quest</Button>
      </div>
      
      <div className="bg-base-200 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-base-300">
              <tr>
                <th className="p-4 font-semibold">Title</th>
                <th className="p-4 font-semibold">Stat Target</th>
                <th className="p-4 font-semibold">Base XP</th>
                <th className="p-4 font-semibold">Cadence</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {quests.map((quest) => (
                <tr key={quest.id} className="border-b border-base-300 last:border-b-0 hover:bg-base-300/50 transition-colors">
                  <td className="p-4 font-medium">{quest.title}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${getStatColor(quest.statTarget)}`}>{quest.statTarget}</span>
                  </td>
                  <td className="p-4">{quest.baseXP}</td>
                  <td className="p-4">{quest.cadence}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => handleOpenModalForEdit(quest)}><EditIcon className="w-4 h-4" /></Button>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteQuest(quest.id)}><TrashIcon className="w-4 h-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingQuest ? 'Edit Quest Template' : 'Create New Quest Template'}>
        <QuestTemplateForm
          initialData={editingQuest}
          onSave={handleSaveQuest}
          onCancel={handleCloseModal}
          loading={loading}
        />
      </Modal>
    </div>
  );
};

export default QuestTemplates;
