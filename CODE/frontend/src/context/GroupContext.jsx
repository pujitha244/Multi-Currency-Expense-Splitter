import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const GroupContext = createContext();

export const GroupProvider = ({ children }) => {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchGroups = async () => {
    try {
      const { data } = await axios.get('/api/groups');
      setGroups(data);
    } catch (error) {
      console.error(error);
    }
  };

  const createGroup = async (groupData) => {
    try {
      await axios.post('/api/groups', groupData);
      fetchGroups();
    } catch (error) {
      console.error(error);
    }
  };

  const selectGroup = (group) => {
    setSelectedGroup(group);
  };

  return (
    <GroupContext.Provider value={{ groups, selectedGroup, fetchGroups, createGroup, selectGroup, loading }}>
        {children}
    </GroupContext.Provider>
  );
};
