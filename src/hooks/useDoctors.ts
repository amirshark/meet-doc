import {useEffect} from 'react';
import {useQuery} from '@tanstack/react-query';
import {BASE_URL, fetcher} from '../api/apiClient';
import {useDoctorStore, type Doctor} from '../store/useDoctorStore';

export function useDoctors() {
  const setDoctors = useDoctorStore(state => state.setDoctors);

  const query = useQuery({
    queryKey: ['doctors'],
    queryFn: () => fetcher<any>(BASE_URL),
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
