import { Visitor } from "../models/visitor.model.js";

/**
 * Increase Visitor Count
 */
export const addVisitor = async (req, res) => {
  try {
    let visitor = await Visitor.findOne();

    if (!visitor) {
      visitor = new Visitor({ totalVisitors: 1 });
      await visitor.save();
    } else {
      visitor.totalVisitors += 1;
      await visitor.save();
    }

    res.json({
      success: true,
      visitors: visitor.totalVisitors,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/**
 * Get Visitor Count
 */
export const getVisitors = async (req, res) => {
  try {
    const visitor = await Visitor.findOne();

    res.json({
      visitors: visitor ? visitor.totalVisitors : 0,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
