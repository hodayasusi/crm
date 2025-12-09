import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Users,
  Plus,
  Edit,
  Trash2,
  Search,
  ArrowRight,
  Eye,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/lib/utils";
import GroupsService from "@/services/entities/GroupsService";
import GroupModal from "@/components/workspace/entities/groups/GroupModal";
import { groups, groupMemberships } from "@/lib/mockData";

const getGroupTypeBadge = (type) => {
  const config = {
    customer: { color: "bg-blue-100 text-blue-800", text: "לקוחות" },
    agent: { color: "bg-purple-100 text-purple-800", text: "משווקים" },
    mixed: { color: "bg-gray-100 text-gray-800", text: "מעורב" },
  };
  const groupConfig = config[type] || config.mixed;
  return <Badge className={groupConfig.color}>{groupConfig.text}</Badge>;
};

const getStatusBadge = (status) => {
  const config = {
    active: { color: "bg-green-100 text-green-800", text: "פעיל" },
    inactive: { color: "bg-gray-100 text-gray-800", text: "לא פעיל" },
  };
  const statusConfig = config[status] || config.active;
  return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

// Helper function to count members
const getMemberCount = (groupId) => {
  return groupMemberships.filter(
    (gm) => gm.group_id === groupId && gm.status === "active"
  ).length;
};

// --- Refactored Helper Functions ---
const fetchGroupsData = async (setAllGroups, setLoading) => {
  setLoading(true);
  try {
    const { success, results } = await GroupsService.getAll();
    if (success) {
      const groupsWithMemberCount = results.map((group) => ({
        ...group,
        memberCount: getMemberCount(group.id),
      }));
      setAllGroups(groupsWithMemberCount);
    } else {
      setAllGroups([]); // If API call is successful but success is false
    }
  } catch (error) {
    console.error("Error fetching groups:", error);
    setAllGroups([]); // Reset on error
  } finally {
    setLoading(false);
  }
};

const saveGroup = async (group, groupData) => {
  if (group) {
    return await GroupsService.update(group.id, groupData);
  } else {
    return await GroupsService.create(groupData);
  }
};

const removeGroup = async (groupId) => {
  if (
    window.confirm(
      "האם אתה בטוח שברצונך למחוק קבוצה זו? פעולה זו תסיר את כל החברים מהקבוצה."
    )
  ) {
    return await GroupsService.delete(groupId);
  }
  return { success: false }; // User cancelled
};

export default function GroupsAdmin() {
  const navigate = useNavigate();
  const [allGroups, setAllGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  const fetchGroups = () => fetchGroupsData(setAllGroups, setLoading);

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleBack = () => {
    navigate(createPageUrl("search"));
  };

  const handleAddGroup = () => {
    setEditingGroup(null);
    setIsModalOpen(true);
  };

  const handleEditGroup = (group) => {
    setEditingGroup(group);
    setIsModalOpen(true);
  };

  const handleSaveGroup = async (groupData) => {
    try {
      const result = await saveGroup(editingGroup, groupData);
      if (result.success) {
        setIsModalOpen(false);
        setEditingGroup(null);
        fetchGroups(); // Refresh data
      } else {
        alert("שגיאה בשמירת הקבוצה: " + (result.message || "פעולה נכשלה."));
      }
    } catch (error) {
      console.error("Error saving group:", error);
      alert("שגיאה בשמירת הקבוצה: " + (error.message || "שגיאה בלתי צפויה."));
    }
  };

  const handleDeleteGroup = async (groupId) => {
    try {
      const result = await removeGroup(groupId);
      if (result.success) {
        fetchGroups(); // Refresh data
      } else if (result.success === false && result.message) {
        alert("שגיאה במחיקת הקבוצה: " + result.message);
      }
    } catch (error) {
      console.error("Error deleting group:", error);
      alert("שגיאה במחיקת הקבוצה: " + (error.message || "שגיאה בלתי צפויה."));
    }
  };

  const handleViewMembers = (group) => {
    // In a real app, this would navigate to a detailed members view
    alert(`צפייה בחברי קבוצה "${group.group_name}" - תכונה בפיתוח`);
  };

  const filteredGroups = allGroups.filter(
    (group) =>
      group.group_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (group.description &&
        group.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Layout>
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    ניהול קבוצות
                  </h1>
                  <p className="text-gray-600">
                    ניהול קבוצות לקוחות ומשווקים במערכת
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="gap-2"
                >
                  <ArrowRight className="w-4 h-4" /> חזור
                </Button>
                <Button onClick={handleAddGroup} className="gap-2">
                  <Plus className="w-4 h-4" />
                  קבוצה חדשה
                </Button>
              </div>
            </div>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  רשימת קבוצות ({filteredGroups.length})
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="חפש קבוצות..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredGroups.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    {searchQuery ? "לא נמצאו קבוצות" : "אין קבוצות במערכת"}
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {searchQuery
                      ? "נסה לחפש במילים אחרות"
                      : "התחל על ידי יצירת קבוצה ראשונה"}
                  </p>
                  {!searchQuery && (
                    <Button onClick={handleAddGroup}>צור קבוצה ראשונה</Button>
                  )}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>שם קבוצה</TableHead>
                      <TableHead>תיאור</TableHead>
                      <TableHead>סוג</TableHead>
                      <TableHead>חברים</TableHead>
                      <TableHead>מקסימום חברים</TableHead>
                      <TableHead>סטטוס</TableHead>
                      <TableHead>נוצר על ידי</TableHead>
                      <TableHead className="text-right">פעולות</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredGroups.map((group) => (
                      <TableRow key={group.id}>
                        <TableCell>
                          <div className="font-medium">{group.group_name}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-500 max-w-xs truncate">
                            {group.description || "-"}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getGroupTypeBadge(group.group_type)}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">
                              {group.memberCount}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {group.max_members
                            ? group.max_members.toLocaleString()
                            : "ללא הגבלה"}
                        </TableCell>
                        <TableCell>{getStatusBadge(group.status)}</TableCell>
                        <TableCell>{group.created_by}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleViewMembers(group)}
                              title="צפה בחברים"
                            >
                              <Eye className="w-4 h-4 text-blue-500" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditGroup(group)}
                              title="ערוך קבוצה"
                            >
                              <Edit className="w-4 h-4 text-gray-500" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDeleteGroup(group.id)}
                              title="מחק קבוצה"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <GroupModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            group={editingGroup}
            onSave={handleSaveGroup}
          />
        </div>
      </div>
    </Layout>
  );
}
