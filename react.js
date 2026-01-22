import{useQuery , useMutation , useQueryClient} from '@tanstack/react-query';
import axios from 'axios';

const fetchProduct = async (id) => {
  const{data} = await axios.get('/api/products/${id}');
  return data;
};

export function ProductDetail({ productId}){
  const queryClient = useQueryClient();

  // 1&2. requirement cache and server  cached data 
  const {
    data,isloading } = useQuery({
      queryKey: ['product', productId],
      queryfn: () => fetchProduct(productId);
      staleTime: 1000*60, //keep data fresh for 1 minute
    });

    // 3. requirement: Invalidate cache on data change
    const mutation = useMutation({
      mutationFn: (updatedProduct) => axios.put('/api/products/${productId}', updatedProduct),
      onSuccess: () => {
        //This forces the frontend to refetch the data from the backend
        queryClient.invalidateQueries({querykey: ['product',productId] });
        alert("cache invalidated and updated!");
      },
    });

    if(isLoading) return <div>loading...</div>;

    return(
      <div>
        <h1>{data.name}</h1>
        <button onClick={() => mutation.mutate({name: "Updated Name" })}>
          update product
        </button>
      </div>
    );
  }
}