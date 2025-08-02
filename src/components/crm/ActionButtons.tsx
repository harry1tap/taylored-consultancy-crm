"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FileUpload } from "./FileUpload";
import { cn } from "@/lib/utils";

interface ActionButtonsProps {
  companyId: string;
  companyName: string;
  primaryContactName?: string;
  primaryContactEmail?: string;
  primaryContactPhone?: string;
  onAction: (action: string, data?: unknown) => void;
  className?: string;
  layout?: "horizontal" | "vertical" | "grid";
}

interface ActionModal {
  type: string;
  isOpen: boolean;
  title: string;
}

export function ActionButtons({ 
  companyId, 
  companyName, 
  primaryContactName,
  primaryContactEmail,
  primaryContactPhone,
  onAction, 
  className,
  layout = "horizontal"
}: ActionButtonsProps) {
  const [activeModal, setActiveModal] = useState<ActionModal>({ type: "", isOpen: false, title: "" });
  const [formData, setFormData] = useState({
    conversationType: "whatsapp",
    noteTitle: "",
    noteContent: "",
    reminderTitle: "",
    reminderContent: "",
    reminderDate: "",
    reminderTime: "",
    callNotes: ""
  });

  const openModal = (type: string, title: string) => {
    setActiveModal({ type, isOpen: true, title });
  };

  const closeModal = () => {
    setActiveModal({ type: "", isOpen: false, title: "" });
    setFormData({
      conversationType: "whatsapp",
      noteTitle: "",
      noteContent: "",
      reminderTitle: "",
      reminderContent: "",
      reminderDate: "",
      reminderTime: "",
      callNotes: ""
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    switch (activeModal.type) {
      case "conversation":
        onAction("start_conversation", {
          type: formData.conversationType,
          contact: primaryContactName,
          contactEmail: primaryContactEmail,
          contactPhone: primaryContactPhone
        });
        break;
      case "note":
        onAction("add_note", {
          title: formData.noteTitle,
          content: formData.noteContent,
          companyId,
          companyName
        });
        break;
      case "reminder":
        onAction("create_reminder", {
          title: formData.reminderTitle,
          content: formData.reminderContent,
          dueDate: `${formData.reminderDate}T${formData.reminderTime}`,
          companyId,
          companyName
        });
        break;
      case "call":
        onAction("make_call", {
          notes: formData.callNotes,
          contact: primaryContactName,
          contactPhone: primaryContactPhone,
          companyId,
          companyName
        });
        break;
    }
    
    closeModal();
  };

  const handleFileUpload = (files: File[]) => {
    onAction("upload_files", {
      files,
      companyId,
      companyName
    });
  };

  const actionButtons = [
    {
      id: "conversation",
      label: "Start Conversation",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: "bg-green-600 hover:bg-green-700",
      action: () => openModal("conversation", "Start a Conversation")
    },
    {
      id: "note",
      label: "Add Note",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      color: "bg-blue-600 hover:bg-blue-700",
      action: () => openModal("note", "Add a Note")
    },
    {
      id: "reminder",
      label: "Create Reminder",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "bg-orange-600 hover:bg-orange-700",
      action: () => openModal("reminder", "Create a Reminder")
    },
    {
      id: "call",
      label: "Call Company",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      color: "bg-purple-600 hover:bg-purple-700",
      action: () => openModal("call", "Call Company")
    }
  ];

  const getLayoutClasses = () => {
    switch (layout) {
      case "vertical":
        return "flex flex-col space-y-2";
      case "grid":
        return "grid grid-cols-2 gap-2";
      default:
        return "flex flex-wrap gap-2";
    }
  };

  return (
    <>
      <div className={cn(getLayoutClasses(), className)}>
        {actionButtons.map((button) => (
          <Button
            key={button.id}
            onClick={button.action}
            className={cn("text-white font-medium", button.color)}
            size={layout === "grid" ? "sm" : "default"}
          >
            {button.icon}
            <span className="ml-2">{button.label}</span>
          </Button>
        ))}
        
        {/* File Upload Button */}
        <div className={layout === "vertical" ? "mt-2" : ""}>
          <FileUpload 
            onFileUpload={handleFileUpload}
            compact={true}
            maxFiles={5}
            maxFileSize={10}
          />
        </div>
      </div>

      {/* Modals */}
      {activeModal.isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={closeModal}
            />
            
            {/* Modal */}
            <div className="relative w-full max-w-md bg-white rounded-lg shadow-xl">
              <form onSubmit={handleSubmit}>
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">{activeModal.title}</h3>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-100 rounded-full"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4">
                  {/* Start Conversation Modal */}
                  {activeModal.type === "conversation" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Conversation Type
                        </label>
                        <select
                          value={formData.conversationType}
                          onChange={(e) => setFormData(prev => ({ ...prev, conversationType: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="whatsapp">WhatsApp</option>
                          <option value="chat">Live Chat</option>
                          <option value="email">Email</option>
                        </select>
                      </div>
                      
                      {primaryContactName && (
                        <div className="bg-gray-50 p-3 rounded-md">
                          <h4 className="text-sm font-medium text-gray-900">Primary Contact</h4>
                          <p className="text-sm text-gray-600">{primaryContactName}</p>
                          {primaryContactEmail && <p className="text-xs text-gray-500">{primaryContactEmail}</p>}
                          {primaryContactPhone && <p className="text-xs text-gray-500">{primaryContactPhone}</p>}
                        </div>
                      )}
                    </>
                  )}

                  {/* Add Note Modal */}
                  {activeModal.type === "note" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Note Title
                        </label>
                        <input
                          type="text"
                          value={formData.noteTitle}
                          onChange={(e) => setFormData(prev => ({ ...prev, noteTitle: e.target.value }))}
                          placeholder="Enter note title..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Note Content
                        </label>
                        <textarea
                          value={formData.noteContent}
                          onChange={(e) => setFormData(prev => ({ ...prev, noteContent: e.target.value }))}
                          placeholder="Enter your note..."
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                          required
                        />
                      </div>
                    </>
                  )}

                  {/* Create Reminder Modal */}
                  {activeModal.type === "reminder" && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Reminder Title
                        </label>
                        <input
                          type="text"
                          value={formData.reminderTitle}
                          onChange={(e) => setFormData(prev => ({ ...prev, reminderTitle: e.target.value }))}
                          placeholder="Enter reminder title..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Description
                        </label>
                        <textarea
                          value={formData.reminderContent}
                          onChange={(e) => setFormData(prev => ({ ...prev, reminderContent: e.target.value }))}
                          placeholder="Enter reminder description..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Date
                          </label>
                          <input
                            type="date"
                            value={formData.reminderDate}
                            onChange={(e) => setFormData(prev => ({ ...prev, reminderDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            required
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Time
                          </label>
                          <input
                            type="time"
                            value={formData.reminderTime}
                            onChange={(e) => setFormData(prev => ({ ...prev, reminderTime: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Call Modal */}
                  {activeModal.type === "call" && (
                    <>
                      {primaryContactPhone && (
                        <div className="bg-gray-50 p-3 rounded-md">
                          <h4 className="text-sm font-medium text-gray-900">Calling</h4>
                          <p className="text-sm text-gray-600">{primaryContactName}</p>
                          <p className="text-sm font-medium text-gray-900">{primaryContactPhone}</p>
                        </div>
                      )}
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Call Notes (Optional)
                        </label>
                        <textarea
                          value={formData.callNotes}
                          onChange={(e) => setFormData(prev => ({ ...prev, callNotes: e.target.value }))}
                          placeholder="Add any notes about this call..."
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end space-x-3 p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={closeModal}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className={cn(
                      "text-white",
                      activeModal.type === "conversation" && "bg-green-600 hover:bg-green-700",
                      activeModal.type === "note" && "bg-blue-600 hover:bg-blue-700",
                      activeModal.type === "reminder" && "bg-orange-600 hover:bg-orange-700",
                      activeModal.type === "call" && "bg-purple-600 hover:bg-purple-700"
                    )}
                  >
                    {activeModal.type === "conversation" && "Start Conversation"}
                    {activeModal.type === "note" && "Add Note"}
                    {activeModal.type === "reminder" && "Create Reminder"}
                    {activeModal.type === "call" && "Start Call"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}