import Product from "../models/Product.js";
import Resource from "../models/Resource.js";

 export const getDashboardStats =
  async (req, res) => {

    try {

      // User Products
      const productsCount =
        await Product.countDocuments({
          seller: req.user._id,
        });

      // User Resources
      const resourcesCount =
        await Resource.countDocuments({
          uploadedBy: req.user._id,
        });

      // Marketplace Products
      const marketplaceProducts =
        await Product.countDocuments({
          college: req.user.college,
        });

      res.status(200).json({

        productsCount,

        resourcesCount,

        marketplaceProducts,

      });

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to fetch dashboard stats",
      });
    }
};

