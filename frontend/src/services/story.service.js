import api from './api';

export const storyService = {
  // Get all stories with pagination and filters
  getStories: async (params = {}) => {
    const response = await api.get('/stories', { params });
    return response.data;
  },

  // Get single story by ID
  getStory: async (id) => {
    const response = await api.get(`/stories/${id}`);
    return response.data;
  },

  // Get user's own story
  getMyStory: async () => {
    const response = await api.get('/stories/my/story');
    return response.data;
  },

  // Create new story
  createStory: async (storyData) => {
    const response = await api.post('/stories', storyData);
    return response.data;
  },

  // Update story
  updateStory: async (id, storyData) => {
    const response = await api.put(`/stories/${id}`, storyData);
    return response.data;
  },

  // Delete story
  deleteStory: async (id) => {
    const response = await api.delete(`/stories/${id}`);
    return response.data;
  },
};
