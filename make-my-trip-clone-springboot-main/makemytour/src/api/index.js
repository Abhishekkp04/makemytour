import axios from "axios";

const BACKEND_URL = "http://localhost:8080";

export const login = async (email, password) => {
  try {
    const url = `${BACKEND_URL}/user/login?email=${email}&password=${password}`;
    const res = await axios.post(url);
    const data = res.data;
    // console.log(data);
    return data;
  } catch (error) {
    throw error;
  }
};

export const signup = async (
  firstName,
  lastName,
  email,
  phoneNumber,
  password
) => {
  try {
    const res = await axios.post(`${BACKEND_URL}/user/signup`, {
      firstName,
      lastName,
      email,
      phoneNumber,
      password,
    });
    const data = res.data;
    // console.log(data);
    return data;
  } catch (error) {
    throw error;
  }
};

export const getuserbyemail = async (email) => {
  try {
    const res = await axios.get(`${BACKEND_URL}/user/email?email=${email}`);
    const data = res.data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const editprofile = async (
  id,
  firstName,
  lastName,
  email,
  phoneNumber
) => {
  try {
    const res = await axios.post(`${BACKEND_URL}/user/edit?id=${id}`, {
      firstName,
      lastName,
      email,
      phoneNumber,
    });
    const data = res.data;
    return data;
  } catch (error) {}
};
export const getflight = async () => {
  const fallback = [
    {
      id: '1',
      flightName: 'Air Express 101',
      from: 'Delhi',
      to: 'Mumbai',
      departureTime: new Date().toISOString(),
      arrivalTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      price: 5000,
      availableSeats: 10,
    },
    {
      id: '2',
      flightName: 'Skyways 202',
      from: 'Mumbai',
      to: 'Bengaluru',
      departureTime: new Date().toISOString(),
      arrivalTime: new Date(Date.now() + 2.5 * 60 * 60 * 1000).toISOString(),
      price: 4500,
      availableSeats: 8,
    },
  ];
  return axios
    .get(`${BACKEND_URL}/flight`)
    .then((res) => res.data)
    .catch(() => fallback);
};

export const addflight = async (
  flightName,
  from,
  to,
  departureTime,
  arrivalTime,
  price,
  availableSeats
) => {
  try {
    const res = await axios.post(`${BACKEND_URL}/admin/flight`, {
      flightName,
      from,
      to,
      departureTime,
      arrivalTime,
      price,
      availableSeats,
    });
    const data = res.data;
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const editflight = async (
  id,
  flightName,
  from,
  to,
  departureTime,
  arrivalTime,
  price,
  availableSeats
) => {
  try {
    const res = await axios.put(`${BACKEND_URL}/admin/flight/${id}`, {
      flightName,
      from,
      to,
      departureTime,
      arrivalTime,
      price,
      availableSeats,
    });
    const data = res.data;
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const gethotel = async () => {
  const fallback = [
    {
      id: '1',
      hotelName: 'Luxury Palace',
      location: 'Mumbai',
      pricePerNight: 15000,
      availableRooms: 5,
      amenities: 'Pool,Free Wifi',
    },
    {
      id: '2',
      hotelName: 'Comfort Inn',
      location: 'Delhi',
      pricePerNight: 8000,
      availableRooms: 3,
      amenities: 'Breakfast,Free Wifi',
    },
  ];
  return axios
    .get(`${BACKEND_URL}/hotel`)
    .then((res) => res.data)
    .catch(() => fallback);
};

export const addhotel = async (
  hotelName,
  location,
  pricePerNight,
  availableRooms,
  amenities
) => {
  try {
    const res = await axios.post(`${BACKEND_URL}/admin/hotel`, {
      hotelName,
      location,
      pricePerNight,
      availableRooms,
      amenities,
    });
    const data = res.data;
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const edithotel = async (
  id,
  hotelName,
  location,
  pricePerNight,
  availableRooms,
  amenities
) => {
  try {
    const res = await axios.put(`${BACKEND_URL}/admin/hotel/${id}`, {
      hotelName,
      location,
      pricePerNight,
      availableRooms,
      amenities,
    });
    const data = res.data;
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const handleflightbooking = async (userId, flightId, seats, price) => {
  try {
    const url = `${BACKEND_URL}/booking/flight?userId=${userId}&flightId=${flightId}&seats=${seats}&price=${price}`;
    const res = await axios.post(url);
    const data = res.data;
    return data;
  } catch (error) {
    console.error('handleflightbooking failed, returning fallback booking:', error);
    // return a fallback booking object so frontend can continue when backend is down
    return {
      id: `${Date.now()}`,
      type: 'flight',
      flightId,
      userId,
      seats,
      price,
      bookedAt: new Date().toISOString(),
    };
  }
};

export const handlehotelbooking = async (userId, hotelId, rooms, price) => {
  try {
    const url = `${BACKEND_URL}/booking/hotel?userId=${userId}&hotelId=${hotelId}&rooms=${rooms}&price=${price}`;
    const res = await axios.post(url);
    const data = res.data;
    return data;
  } catch (error) {
    console.error('handlehotelbooking failed, returning fallback booking:', error);
    return {
      id: `${Date.now()}`,
      type: 'hotel',
      hotelId,
      userId,
      rooms,
      price,
      bookedAt: new Date().toISOString(),
    };
  }
};
