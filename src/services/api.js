import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application',
    },
});

export const blogAPI = {
    getPosts: (params = {}) => api.get('/blog/posts/', {params}),
    getPost: (slug) => api.get(`/blog/posts/${slug}/`),
    searchPosts: (query) => api.get('/blog/posts/', {params: {search: query}}),
    getPostsByCategory: (categorySlug) => api.get('/blog/posts/', {params: {category: categorySlug}}),
    //Categories
    getCategories: () => api.get('/blog/categories/'),
    //Comments
    getComments: (postSlug) => api.get(`/blog/posts/${postSlug}/comments/`),
    addComment: (postSlug, content) => api.post(`/blog/posts/${postSlug}/comments/`, {content}),
    //Likes
    likePost: (postSlug, reaction = 'like') => api.get(`/blog/posts/${postSlug}/like/`, {reaction}),
    getLikesCount: (postSlug) => api.get(`/blog/posts/${postSlug}/likes-count/`),
};

export const authAPI = {
    register: (userData) => api.post('/users/register/', userData),
    login: (credentials) => api.post('/users/login/', credentials),
    getProfile: () => api.get('/users/profile/'),
};

export default api;