const productImages = {
  "prod_balon": "/img/prod_balon.jpg",
  "prod_botella": "/img/prod_botella.jpg",
  "prod_guantes": "/img/prod_guantes.jpg",
  "prod_raqueta": "/img/prod_raqueta.jpg"
};

export const getImagenProducto = (codigoImg) => {
  
  if (productImages[codigoImg]) {
    return productImages[codigoImg];
  }
  

  if (codigoImg && codigoImg.startsWith("http")) {
    return codigoImg;
  }

  return "/img/prod_balon.jpg"; 
};