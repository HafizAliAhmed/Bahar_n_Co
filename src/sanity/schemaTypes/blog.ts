export default {
    name:"blog",
    type:"document",
    title:"  Blog",
    fields: [
        {
            name:"title",
            type:"string",
            title:"Name of Blog"
          },
          {
            name:'slug',
            type:"slug",
            title:"Slug of Blog",
          },
        {
            name: "images",
            type: "array",
            title: "Product Images",
            of: [{ type: "image" }],
        },
          {
            name:"description",
            type:"text",
            title:"Description of Product",
          },
    ],
   
  
}
