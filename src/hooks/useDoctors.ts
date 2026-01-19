import {useEffect} from 'react';
import {useQuery} from '@tanstack/react-query';
import {fetcher} from '../api/fetch';
import API from '../api';
import {useDoctorStore, type Doctor} from '../store/useDoctorStore';

const api = new API();

export function useDoctors() {
  const setDoctors = useDoctorStore(state => state.setDoctors);

  const query = useQuery({
    queryKey: ['doctors'],
    queryFn: () => fetcher(api.baseURL),
  });

  useEffect(() => {
    const data = query.data;

    if (!data) {
      return;
    }

    const list: Doctor[] =
      (Array.isArray(data) ? data : data?.doctors) || [];

    setDoctors(list);
  }, [query.data, setDoctors]);

  return query;
}
