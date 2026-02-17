console.log("Controller loaded");


const testController = (req, res) => {
    res.send("API is working 🚀");
};

module.exports = { testController };

