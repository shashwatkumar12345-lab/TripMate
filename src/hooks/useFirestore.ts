import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, addDoc, updateDoc, doc, getDoc, setDoc, serverTimestamp, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Trip, TripRequest, Bid, Booking, User, UserRole } from '../types';

export function useFirestore() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  // Fetch all trips in real-time
  useEffect(() => {
    const q = query(collection(db, 'trips'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tripsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Trip));
      setTrips(tripsData);
      setLoadingTrips(false);
    }, (error) => {
      console.error("Error fetching trips:", error);
      setLoadingTrips(false);
    });

    return unsubscribe;
  }, []);

  // Fetch user profile
  const fetchUserProfile = async (uid: string) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        return { id: userDoc.id, ...userDoc.data() } as any as User;
      }
      return null;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      throw error;
    }
  };

  // Create a trip listing (Agency)
  const createTrip = async (tripData: Omit<Trip, 'id' | 'createdAt'>) => {
    try {
      const docRef = await addDoc(collection(db, 'trips'), {
        ...tripData,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error("Error creating trip:", error);
      throw error;
    }
  };

  // Create a custom trip request (Traveler)
  const createTripRequest = async (requestData: Omit<TripRequest, 'id' | 'timestamp' | 'status'>) => {
    try {
      const docRef = await addDoc(collection(db, 'traveler_requests'), {
        ...requestData,
        status: 'Pending',
        timestamp: serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error("Error creating trip request:", error);
      throw error;
    }
  };

  // Create a bid on a traveler request (Agency)
  const createBid = async (bidData: Omit<Bid, 'id' | 'timestamp' | 'status'>) => {
    try {
      const docRef = await addDoc(collection(db, 'trip_bids'), {
        ...bidData,
        status: 'Pending',
        timestamp: serverTimestamp(),
      });
      
      // Update request status to 'Bids Received'
      const requestRef = doc(db, 'traveler_requests', bidData.requestId);
      await updateDoc(requestRef, {
        status: 'Bids Received'
      });

      return docRef.id;
    } catch (error) {
      console.error("Error creating bid:", error);
      throw error;
    }
  };

  // Update booking status
  const updateBookingStatus = async (bookingId: string, status: Booking['status']) => {
    try {
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, { status });
    } catch (error) {
      console.error("Error updating booking status:", error);
      throw error;
    }
  };

  // Save a trip (Traveler)
  const saveTrip = async (userId: string, tripId: string) => {
    try {
      const savedTripRef = doc(db, 'saved_trips', `${userId}_${tripId}`);
      await setDoc(savedTripRef, {
        userId,
        tripId,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error saving trip:", error);
      throw error;
    }
  };

  // Fetch traveler's requests
  const fetchTravelerRequests = (travelerId: string, callback: (requests: TripRequest[]) => void) => {
    const q = query(
      collection(db, 'traveler_requests'),
      where('travelerId', '==', travelerId),
      orderBy('timestamp', 'desc')
    );
    return onSnapshot(q, (snapshot) => {
      const requests = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TripRequest));
      callback(requests);
    });
  };

  // Fetch bids for a request
  const fetchBidsForRequest = (requestId: string, callback: (bids: Bid[]) => void) => {
    const q = query(
      collection(db, 'trip_bids'),
      where('requestId', '==', requestId),
      orderBy('timestamp', 'desc')
    );
    return onSnapshot(q, (snapshot) => {
      const bids = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Bid));
      callback(bids);
    });
  };

  return {
    trips,
    loadingTrips,
    fetchUserProfile,
    createTrip,
    createTripRequest,
    createBid,
    updateBookingStatus,
    saveTrip,
    fetchTravelerRequests,
    fetchBidsForRequest,
  };
}
