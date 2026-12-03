import { API_BASE_URL } from './api';

const getJson = async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Request failed (${response.status}): ${url}`);
    }
    return response.json();
};

const getStaticProfessionals = async () => {
    const data = await getJson(`${import.meta.env.BASE_URL}DoctorsData.JSON`);
    return data.map((professional) => ({
        ...professional,
        _id: professional.id,
        photoURL: professional.profile_image,
        availability: professional.available ? 'yes' : 'no',
        availableDays: professional.availability,
        currentlyWorking: professional.working_at,
        Bio: professional.bio,
        feeBasis: 'service',
    }));
};

export const loadProfessionals = async () => {
    if (API_BASE_URL) {
        return getJson(`${API_BASE_URL}/professionalsData`);
    }
    return getStaticProfessionals();
};

export const loadProfessional = async (id) => {
    if (API_BASE_URL) {
        return getJson(`${API_BASE_URL}/professionalsData/${id}`);
    }

    const professionals = await getStaticProfessionals();
    const professional = professionals.find((item) => item._id === id);
    if (!professional) {
        throw new Response('Professional not found', { status: 404 });
    }
    return professional;
};
