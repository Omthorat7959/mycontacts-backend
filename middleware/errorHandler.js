const constants= require("../routes/constants");
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;

  switch (statusCode) {
    case constants.BAD_REQUEST:
        res.json({title: "not valid", message: err.message, stack: err.stack});
        break;
    case constants.UNAUTHORIZED:
         res.json({title: "validation failed", message: err.message, stack: err.stack});
  
    default:
        console.log("No error, all good");
        break;
  }
};
     module.exports = errorHandler;
