// import page from "@/app/createaccount/page";
// import { simplifiedBlog } from "@/components/interface";
// import { client } from "@/sanity/lib/client";
// import router from "next/router";


// async function getData(id:string){
//     const query = `*[_type == "blog"]{
//         _id,
//         name,
//         images,
//         description,
//     }`;
// const data = await client.fetch(query)
// return data
// }
// export default async function Blog({params}:{params: {id:string}}){
//     const data: simplifiedBlog = await getData(params.id)
//     return (
//         <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
//         {/* Breadcrumb */}
//         <div style={{ fontSize: '14px', color: '#888', marginBottom: '10px', cursor: 'pointer' }} onClick={() => router.push('/')}>
//           Home &gt; Trends &gt;Pret kurtis
//         </div>
  
//         {/* Heading */}
//         <h1 style={{ fontSize: '19px', fontWeight: 'bolder', marginBottom: '20px', letterSpacing: '2px' }}>TRENDS</h1>
  
//         {/* Layout container */}
//         <div style={{ display: 'flex', gap: '20px' }}>
//           {/* Sidebar for recent articles */}
//           <div style={{ width: '25%', minWidth: '200px', paddingRight: '20px' }}>
//             <h3 style={{ fontSize: '12px', paddingBottom: '20px', fontWeight: 'bolder', marginBottom: '30px', borderBottom: '1px solid #ddd', letterSpacing: '1px' }}>
//               RECENT ARTICLES
//             </h3>
//             {/* Recent Articles List */}
//             <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//               <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>PRET KURTIES</div>
//               <div style={{ fontSize: '14px', color: '#999', marginBottom: '10px' }}>April 06, 2023</div>
//             </div>
//             <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//               <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333', marginBottom: '20px' }}>DILARA: Simply Elegant in New Styles</div>
//               <div style={{ fontSize: '14px', color: '#999' }}>April 06, 2023</div>
//             </div>
//             <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
//               <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333' }}>AYMAN: Feel Pretty, Feel Classy</div>
//               <div style={{ fontSize: '14px', color: '#999' }}>April 05, 2023</div>
//             </div>
//           </div>
  
//           {/* Main Content Area */}
//           <div style={{ flex: 1 }}>
//             {/* Title */}
//             <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}></h1>
  
//             {/* Date and Comments */}
//             <div style={{ fontSize: '14px', color: '#999', marginBottom: '20px' }}>
//               on April 06, 2023 &nbsp;|&nbsp; 0 Comments
//             </div>
  
//             {/* Image */}
//             <div style={{ marginBottom: '20px' }}>
//               <img
//                 src='/Pret01.webp'  // Adjust the image path based on your setup
//                 alt={`${page} Image`}
//                 style={{ width: '100%', borderRadius: '1px' }}
//               />
//             </div>
  
//             {/* Content */}
//             <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#333',marginBottom:'20px'  }}>
//             Women's Pret Kurties are ready-made Kurties that available in a range of styles, designs, and fabrics. These are a popular choice for women who want to wear traditional dress without the various options of prints and of having an embroidered with a bit embellishment on it. When looking for women's Pret Kurties, keep the occasion, fabric, and fit in mind.
//             </p>
//             <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#333' }} >
//             There are numerous options available online and in market that represent the culture and modern aesthetics in clothing. There are some prominent brands that sell women's Pret Kurties and are renowned due to their fine and extensive collections for all season.
//             </p>
  
//              {/* Image */}
//              <div style={{ marginBottom: '20px' }}>
//               <img
//                 src='pret02.webp'  // Adjust the image path based on your setup
//                 alt={`${page} Image`}
//                 style={{ width: '100%', borderRadius: '1px', marginBottom: '10px', paddingBottom: '30px', borderBottom: '1px solid #ddd'}}
//               />
  
//   <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
//         {/* Older Post Link */}
//         <div style={{ fontSize: '14px', color: '#333', marginBottom: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center',fontWeight:'bolder' }}>
//           <span style={{ fontSize: '18px', fontWeight: 'bolder', marginRight: '5px' }}>←</span> OLDER POST
//         </div>
  
//         {/* Leave a Comment Header */}
//         <h2 style={{ fontSize: '14px', fontWeight: 'bolder', marginBottom: '20px',paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>LEAVE A COMMENT</h2>
  
//         {/* Comment Form */}
//         <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//           <div style={{ display: 'flex', gap: '20px' }}>
//             {/* Name Field */}
//             <div style={{ flex: 1 }}>
//               <label htmlFor="name" style={{ display: 'block',fontWeight:'bold' ,fontSize: '14px', color: '#333', marginBottom: '5px' }}>
//                 Your Name
//               </label>
//               <input
//                 type="text"
//                 id="name"
//                 name="name"
//                 style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
//               />
//             </div>
  
//             {/* Email Field */}
//             <div style={{ flex: 1 }}>
//               <label htmlFor="email" style={{ display: 'block',fontWeight:'bold', fontSize: '14px', color: '#333', marginBottom: '5px' }}>
//                 Your Email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
//               />
//             </div>
//           </div>
  
//           {/* Comment Field */}
//           <div>
//             <label htmlFor="comment" style={{ display: 'block',fontWeight:'bold', fontSize: '14px', color: '#333', marginBottom: '5px' }}>
//               Your Comment
//             </label>
//             <textarea
//               id="comment"
//               name="comment"
//               rows={4}
//               style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
//             />
//           </div>
  
//           {/* Disclaimer Text */}
//           <p style={{ fontSize: '14px', color: '#999' }}>
//             All blog comments are checked prior to publishing
//           </p>
  
//           <button
//     type="submit"
//     style={{
//       backgroundColor: '#333',
//       color: '#fff',
//       fontSize: '14px',
//       fontWeight: 'bold',
//       padding: '10px 40px',
//       border:'1px solid ',
//       borderRadius: '1px',
//       cursor: 'pointer',
//       alignSelf: 'flex-start',
//       transition: 'background-color 0.3s, color 0.3s' // Smooth transition
//     }}
//     onMouseEnter={(e) => {
//       e.currentTarget.style.backgroundColor = '#fff';
//       e.currentTarget.style.color = '#333';
//     }}
//     onMouseLeave={(e) => {
//       e.currentTarget.style.backgroundColor = '#333';
//       e.currentTarget.style.color = '#fff';
//     }}
//   >
//     POST COMMENT
//   </button>
  
//         </form>
//       </div>
//               </div>
//           </div>
//         </div>
//       </div>
//     )
// }

import { useRouter } from 'next/navigation';

type Props = {
  params: { pret: string };
};

export default function PretPage({ params }: Props) {
  const { pret } = params;
  const router = useRouter();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
       {/* Breadcrumb */}
      <div style={{ fontSize: '14px', color: '#888', marginBottom: '10px', cursor: 'pointer' }} onClick={() => router.push('/')}>
        Home &gt; Trends &gt;Pret kurtis
      </div>

      {/* Heading */}
      <h1 style={{ fontSize: '19px', fontWeight: 'bolder', marginBottom: '20px', letterSpacing: '2px' }}>TRENDS</h1>

      {/* Layout container */}
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Sidebar for recent articles */}
        <div style={{ width: '25%', minWidth: '200px', paddingRight: '20px' }}>
          <h3 style={{ fontSize: '12px', paddingBottom: '20px', fontWeight: 'bolder', marginBottom: '30px', borderBottom: '1px solid #ddd', letterSpacing: '1px' }}>
            RECENT ARTICLES
          </h3>
          {/* Recent Articles List */}
          <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333', marginBottom: '10px' }}>PRET KURTIES</div>
            <div style={{ fontSize: '14px', color: '#999', marginBottom: '10px' }}>April 06, 2023</div>
          </div>
          <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333', marginBottom: '20px' }}>DILARA: Simply Elegant in New Styles</div>
            <div style={{ fontSize: '14px', color: '#999' }}>April 06, 2023</div>
          </div>
          <div style={{ marginBottom: '10px', paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#333' }}>AYMAN: Feel Pretty, Feel Classy</div>
            <div style={{ fontSize: '14px', color: '#999' }}>April 05, 2023</div>
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1 }}>
          {/* Title */}
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>{pret.toUpperCase()}</h1>

          {/* Date and Comments */}
          <div style={{ fontSize: '14px', color: '#999', marginBottom: '20px' }}>
            on April 06, 2023 &nbsp;|&nbsp; 0 Comments
          </div>

          {/* Image */}
          <div style={{ marginBottom: '20px' }}>
            <img
              src='/Pret01.webp'  // Adjust the image path based on your setup
              alt={`${pret} Image`}
              style={{ width: '100%', borderRadius: '1px' }}
            />
          </div>

          {/* Content */}
          <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#333',marginBottom:'20px'  }}>
          Women's Pret Kurties are ready-made Kurties that available in a range of styles, designs, and fabrics. These are a popular choice for women who want to wear traditional dress without the various options of prints and of having an embroidered with a bit embellishment on it. When looking for women's Pret Kurties, keep the occasion, fabric, and fit in mind.
          </p>
          <p style={{ fontSize: '13px', lineHeight: '1.6', color: '#333' }} >
          There are numerous options available online and in market that represent the culture and modern aesthetics in clothing. There are some prominent brands that sell women's Pret Kurties and are renowned due to their fine and extensive collections for all season.
          </p>

           {/* Image */}
           <div style={{ marginBottom: '20px' }}>
            <img
              src='pret02.webp'  // Adjust the image path based on your setup
              alt={`${pret} Image`}
              style={{ width: '100%', borderRadius: '1px', marginBottom: '10px', paddingBottom: '30px', borderBottom: '1px solid #ddd'}}
            />

<div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Older Post Link */}
      <div style={{ fontSize: '14px', color: '#333', marginBottom: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center',fontWeight:'bolder' }}>
        <span style={{ fontSize: '18px', fontWeight: 'bolder', marginRight: '5px' }}>←</span> OLDER POST
      </div>

      {/* Leave a Comment Header */}
      <h2 style={{ fontSize: '14px', fontWeight: 'bolder', marginBottom: '20px',paddingBottom: '20px', borderBottom: '1px solid #ddd' }}>LEAVE A COMMENT</h2>

      {/* Comment Form */}
      <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* Name Field */}
          <div style={{ flex: 1 }}>
            <label htmlFor="name" style={{ display: 'block',fontWeight:'bold' ,fontSize: '14px', color: '#333', marginBottom: '5px' }}>
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
            />
          </div>

          {/* Email Field */}
          <div style={{ flex: 1 }}>
            <label htmlFor="email" style={{ display: 'block',fontWeight:'bold', fontSize: '14px', color: '#333', marginBottom: '5px' }}>
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
            />
          </div>
        </div>

        {/* Comment Field */}
        <div>
          <label htmlFor="comment" style={{ display: 'block',fontWeight:'bold', fontSize: '14px', color: '#333', marginBottom: '5px' }}>
            Your Comment
          </label>
          <textarea
            id="comment"
            name="comment"
            rows={4}
            style={{ width: '100%', padding: '10px', fontSize: '14px', border: '1px solid #ddd', borderRadius: '3px' }}
          />
        </div>

        {/* Disclaimer Text */}
        <p style={{ fontSize: '14px', color: '#999' }}>
          All blog comments are checked prior to publishing
        </p>

        <button
  type="submit"
  style={{
    backgroundColor: '#333',
    color: '#fff',
    fontSize: '14px',
    fontWeight: 'bold',
    padding: '10px 40px',
    border:'1px solid ',
    borderRadius: '1px',
    cursor: 'pointer',
    alignSelf: 'flex-start',
    transition: 'background-color 0.3s, color 0.3s' // Smooth transition
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.backgroundColor = '#fff';
    e.currentTarget.style.color = '#333';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.backgroundColor = '#333';
    e.currentTarget.style.color = '#fff';
  }}
>
  POST COMMENT
</button>

      </form>
    </div>
            </div>
        </div>
      </div> 
    </div>
  
  );
};


    