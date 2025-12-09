import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import GroupsService from "@/services/entities/GroupsService";
import { Users, UserPlus, Loader2 } from "lucide-react";
import EntityBanner from "@/components/common/EntityBanner";

// Renamed getMembershipTypeBadge to getTypeBadge and added getStatusBadge
const getTypeBadge = (type) => {
  const config = {
    member: { color: "bg-blue-100 text-blue-800", text: "חבר" },
    admin: { color: "bg-purple-100 text-purple-800", text: "מנהל" },
    owner: { color: "bg-green-100 text-green-800", text: "בעלים" },
  };
  const membershipConfig = config[type] || config.member;
  return (
    <Badge variant="outline" className={membershipConfig.color}>
      {membershipConfig.text}
    </Badge>
  );
};

const getGroupTypeBadge = (type) => {
  const config = {
    customer: { color: "bg-blue-100 text-blue-800", text: "לקוחות" },
    agent: { color: "bg-purple-100 text-purple-800", text: "משווקים" },
    mixed: { color: "bg-gray-100 text-gray-800", text: "מעורב" },
  };
  const groupConfig = config[type] || config.mixed;
  return <Badge className={groupConfig.color}>{groupConfig.text}</Badge>;
};

// New function to display status
const getStatusBadge = (status) => {
  const config = {
    פעיל: { color: "bg-green-100 text-green-800", text: "פעיל" },
    "לא פעיל": { color: "bg-red-100 text-red-800", text: "לא פעיל" },
    בהמתנה: { color: "bg-yellow-100 text-yellow-800", text: "בהמתנה" },
  };
  const statusConfig = config[status] || config["פעיל"]; // Default to 'פעיל'
  return <Badge className={statusConfig.color}>{statusConfig.text}</Badge>;
};

export default function GroupsView({ entity, entityType }) {
  // State variables
  // entityGroups renamed to memberships as per outline's usage
  const [memberships, setMemberships] = useState([]);
  const [allGroups, setAllGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState(""); // New state for selected group in the dropdown

  // Derived state for groups available to be added
  const availableGroups = allGroups.filter((group) => {
    const isAlreadyMember = memberships.some(
      (membership) => membership.id === group.id
    );
    const correctType =
      group.group_type === entityType || group.group_type === "mixed";
    return !isAlreadyMember && correctType;
  });

  useEffect(() => {
    fetchData();
  }, [entity.id, entityType]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [entityGroupsResult, allGroupsResult] = await Promise.all([
        GroupsService.getForEntity(entity.id, entityType),
        GroupsService.getAll(),
      ]);

      if (entityGroupsResult.success) {
        // Transform the entityGroups result to the 'memberships' structure expected by the outline
        const transformedMemberships = entityGroupsResult.results.map(
          (group) => ({
            id: group.id, // This is the group ID, used for unique key and removal
            group_name: group.group_name,
            description: group.description, // Keeping description, though not explicitly used in outline's display
            group_type: group.group_type, // Keeping group_type, though not explicitly used in outline's display
            membership_type: group.membership.membership_type,
            join_date: group.membership.join_date,
            status: "פעיל", // Assuming a default 'פעיל' status if not provided by API
          })
        );
        setMemberships(transformedMemberships);
      }
      if (allGroupsResult.success) {
        setAllGroups(allGroupsResult.results);
      }
      setSelectedGroup(""); // Reset selected group in the dropdown after data refresh
    } catch (error) {
      console.error("Error fetching groups:", error);
    }
    setLoading(false);
  };

  const handleAddMembership = async () => {
    if (!selectedGroup) return; // Ensure a group is selected
    try {
      await GroupsService.addEntity(selectedGroup, entity.id, entityType);
      fetchData(); // Refresh data after adding
    } catch (error) {
      console.error("Error adding to group:", error);
    }
  };

  // Renamed from handleRemoveFromGroup
  const handleRemoveMembership = async (groupId) => {
    if (confirm("האם אתה בטוח שברצונך להסיר מהקבוצה?")) {
      try {
        await GroupsService.removeMembership(groupId);
        fetchData(); // Refresh data after removal
      } catch (error) {
        console.error("Error removing from group:", error);
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <EntityBanner entity={entity} entityType={entityType} />
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              שיוך לקבוצות
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 p-4 border rounded-lg bg-gray-50">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <UserPlus /> הוספה לקבוצה חדשה
              </h4>
              <div className="flex gap-2">
                <Select onValueChange={setSelectedGroup} value={selectedGroup}>
                  <SelectTrigger className="flex-grow">
                    <SelectValue placeholder="בחר קבוצה..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableGroups.length > 0 ? (
                      availableGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.group_name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-2 text-sm text-gray-500 text-center">
                        אין קבוצות זמינות להוספה
                      </div>
                    )}
                  </SelectContent>
                </Select>
                <Button onClick={handleAddMembership} disabled={!selectedGroup}>
                  הוסף
                </Button>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-8 flex justify-center items-center">
                <Loader2 className="w-6 h-6 animate-spin text-gray-500 mr-2" />
                טוען קבוצות...
              </div>
            ) : memberships.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                הישות לא משוייכת לאף קבוצה.
              </div>
            ) : (
              <div className="space-y-4">
                {memberships.map((membership) => (
                  <div
                    key={membership.id}
                    className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center"
                  >
                    <div>
                      <h4 className="font-semibold">{membership.group_name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusBadge(membership.status)}
                        {getTypeBadge(membership.membership_type)}
                        <Badge variant="outline">
                          הצטרף ב:{" "}
                          {new Date(membership.join_date).toLocaleDateString(
                            "he-IL"
                          )}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleRemoveMembership(membership.id)}
                    >
                      הסר מהקבוצה
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
