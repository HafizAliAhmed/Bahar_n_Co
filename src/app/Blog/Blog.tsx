// import Link from 'next/link';
// import Image from 'next/image';



// // Fetch data from Sanity
// export async function getServerSideProps() {
//   const query = `*[_type == "blog"]{
//       _id,
//       name,
//       images,
//       description,
//   }`;
//   const res = await fetch(query)
//   const data = await res.json();

//   return {
//     props: {
//       blogs: data.result || [],
//     },
//   };
// }

// const Blog = ({ blogs }: { blogs: any[] }) => {
//   return (
//     <div className="blog-container">
//       {blogs.map((blog) => (
//         <div className="blog-card" key={blog._id}>
//           <Link href={`/blog/${blog._id}`}>
//             <Image
//               src={blog.images[0]}
//               alt={blog.name}
//               width={400}
//               height={600}
//               className="blog-image"
//             />
//           </Link>
//           <h2>{blog.name}</h2>
//           <p>{blog.description.substring(0, 100)}...</p>
//           <Link href={`/blog/${blog._id}`}>
//             <button className="read-more">Read More</button>
//           </Link>
//         </div>
//       ))}
//       <style jsx>{`
//         .blog-container {
//           display: flex;
//           justify-content: space-around;
//           flex-wrap: wrap;
//           margin: 20px;
//         }
//         .blog-card {
//           width: 45%;
//           margin: 20px;
//           text-align: center;
//         }
//         .blog-image {
//           object-fit: cover;
//           cursor: pointer;
//         }
//         .read-more {
//           background-color: black;
//           color: white;
//           padding: 10px 20px;
//           margin-top: 10px;
//           cursor: pointer;
//           border: none;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Blog;
                         // 2nd code :(

// "use client";

// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';

// const Blog: React.FC = () => {
//   const posts = [
//     { id: 'PRET_KURTIS', title: 'PRET KURTIES', imageUrl: '/bg.webp' },
//     { id: 'DILARA.Simply.Elegant.in.New.Styles', title: 'DILARA: Simply Elegant in New Styles', imageUrl: '/bg2.webp' },
   
//   ];

//   return (
//     <div style={{ padding: '20px', backgroundColor: '#f5f5f5', fontFamily: 'Arial, sans-serif' }}>
      
//        {/* Breadcrumb */}
//        <div style={{ fontSize: '14px', color: '#888', marginBottom: '10px' }}>Home &gt; Trends</div>

//        {/* Heading */}
//        <h1 style={{ fontSize: '19px', fontWeight:'bolder', marginBottom: '20px', letterSpacing: '2px' }}>TRENDS</h1>

//        <div style={{ display: 'flex', flexWrap: 'wrap' }}>

//          {/* Sidebar for recent articles */}
//          <div style={{ width: '25%', paddingRight: '20px', minWidth: '200px' }}>
//            <h3 style={{ fontSize: '12px', paddingBottom: '20px', fontWeight: 'bolder', marginBottom: '30px', borderBottom: '1px solid #ddd', letterSpacing: '1px' }}>
//              RECENT ARTICLES
//            </h3>
//            {/* Recent Articles List */}
//            <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333',marginBottom:'10px' }}>PRET KURTIES</div>
//              <div style={{ fontSize: '14px', color: '#999', marginBottom: '10px' }}>April 06, 2023</div>
//            </div>
//            <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333',marginBottom:'20px' }}>DILARA: Simply Elegant in New Styles</div>
//              <div style={{ fontSize: '14px', color: '#999' }}>April 06, 2023</div>
//            </div>
//            <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333' }}>AYMAN: Feel Pretty, Feel Classy</div>
//              <div style={{ fontSize: '14px', color: '#999' }}>April 05, 2023</div>
//            </div>
//          </div>
        
//         <div style={{
//           width: '75%', paddingLeft: '20px', display: 'grid',
//           gridTemplateColumns: '1fr 1fr', gap: '30px',
//         }}>
//           {posts.map((post) => (
//             <div key={post.id} style={{ fontSize: '17px', fontWeight: 'bold', color: '#333' }}>
//               <Link href={`/${post.id}`}>
//                 <Image
//                   src={post.imageUrl}
//                   alt={post.title}
//                   width={500}
//                   height={500}
//                   style={{ width: '100%',
//                    borderRadius: '1px',
//                     marginBottom: '15px' }}
//                 />
//               </Link>
//               {post.title}
//               <div style={{ fontSize: '12px', color: '#999999', paddingBottom: '10px', fontWeight: 'lighter', letterSpacing: '2px' }}>
//                 on April 06, 2023 0 Comments
//               </div>
//               <p style={{ fontSize: '14px', fontWeight: 'normal', color: 'black', marginBottom: '20px' }}>
//               Make Your Every Summer Day KHAS with KHAS! We are now completely moved towards the spring/summer 2023 season as the fall season has been disappeared. We are very happy about this since it means we are now be able to...
//               </p>
//               <button
//                 style={{
//                   padding: '10px 50px', fontSize: '12px', fontWeight: 'bold', color: 'black', backgroundColor: 'White',
//                   border: '1px solid', borderRadius: '1px', cursor: 'pointer', transition: 'background-color 0.3s ease, color 0.3s ease'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.backgroundColor = 'black';
//                   e.currentTarget.style.color = 'white';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.backgroundColor = 'white';
//                   e.currentTarget.style.color = 'black';
//                 }}
//               >
//                 READ MORE
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div style={{
//         display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px',
//         fontSize: '14px', color: '#333', marginTop: '40px', paddingTop: '80px', borderTop: '1px solid #ddd'
//       }}>
//         <button style={{ cursor: 'pointer', border: 'none', background: 'none' }}>❮ PREV</button>
//         <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>1</span>
//         <span style={{ cursor: 'pointer' }}>2</span>
//         <span style={{ cursor: 'pointer' }}>3</span>
//         <span>...</span>
//         <span style={{ cursor: 'pointer' }}>5</span>
//         <button style={{ cursor: 'pointer', border: 'none', background: 'none' }}>NEXT ❯</button>
//       </div>
//     </div>
//   );
// };

// export default Blog;
import { simplifiedBlog } from "@/components/interface";
import { client } from "@/sanity/lib/client";
import BlogCard from "@/components/BlogCard";

async function getData() {
  const query = 
  `*[_type == "blog"]{
  _id,
description,
    "slug":slug.current,
     "images": images[].asset->url
}`;
  const data = await client.fetch(query);
  return data;
}


const Blog = async () => {
  const data: simplifiedBlog[] = await getData();

  return (
    <div className="bg-white">
       <div className="mx-auto max-w-8-lg px-8 py-16 mt-1">
        <div className="flex justify-center items-center">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
            <span className="border-bottom 1px solid">WINTER LINEN & CHIFFON</span>
          </h2>
        </div>
        <div className="mt-1 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      </div> 
    </div>
  );
};
export default  Blog
