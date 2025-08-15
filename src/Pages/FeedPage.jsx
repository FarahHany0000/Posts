import React, { useContext } from 'react';
import { CountContext } from '../Context/Context.jsx'; 

export default function FeedPage() {
  const { count, setCount } = useContext(CountContext);

  return (
    <>
      <p onClick={() => setCount(count + 1)} className='p-5 text-4xl'>
        FEED page {count}

      </p>
       
      
    </>
  );
}
