import React from 'react';
import Types { Movie } from '../Types';
import { getMovies } from '../Api';

const useFetchMovies = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    
        const fetchMovies = async () => {
            try {
              const movies = await getMovies();
              setMovies(movies);  
            } catch(err) {
            console.error("Erro ao buscar filmes:", err);
            }
};  

useEffect(() => {
fetchMovies();
});
    return {}
}

