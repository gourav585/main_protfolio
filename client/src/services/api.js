import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const PHP_API_URL = import.meta.env.VITE_PHP_API_URL || 'http://localhost/php/generate_contact_pdf.php';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// PHP API client (for PDF generation)
const phpApi = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contactAPI = {
  // Submit to Node.js backend (MongoDB)
  submitContact: async (formData) => {
    const response = await api.post('/contact', formData);
    return response.data;
  },
  
  // Submit to PHP backend (PDF generation)
  generatePDF: async (formData) => {
    const response = await phpApi.post(PHP_API_URL, formData);
    return response.data;
  },
  
  // Submit to both backends (MongoDB + PDF)
  submitContactWithPDF: async (formData) => {
    try {
      // Submit to Node.js backend
      const nodeResponse = await api.post('/contact', formData);
      
      // Generate PDF with PHP
      const pdfResponse = await phpApi.post(PHP_API_URL, formData);
      
      return {
        success: true,
        message: 'Message saved and PDF generated successfully!',
        mongo: nodeResponse.data,
        pdf: pdfResponse.data,
      };
    } catch (error) {
      // If one fails, try the other
      try {
        const pdfResponse = await phpApi.post(PHP_API_URL, formData);
        return {
          success: true,
          message: 'PDF generated successfully! (Note: Could not save to database)',
          pdf: pdfResponse.data,
        };
      } catch (pdfError) {
        throw error; // Throw original error
      }
    }
  },
};

export default api;
