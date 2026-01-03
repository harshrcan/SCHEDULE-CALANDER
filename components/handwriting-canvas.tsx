"use client"

import { useEffect, useRef, useState } from "react";
import type { Canvas as FabricCanvas } from "fabric";

interface HandwritingCanvasProps {
  width: number;
  height: number;
  canvasData?: string;
  onSave?: (data: string) => void;
  className?: string;
}

export function HandwritingCanvas({
  width,
  height,
  canvasData,
  onSave,
  className = "",
}: HandwritingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<FabricCanvas | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    let canvas: FabricCanvas | null = null;

    // Dynamically import fabric to avoid SSR issues
    import("fabric").then((fabric) => {
      if (!canvasRef.current) return;

      // Initialize Fabric.js canvas
      canvas = new fabric.Canvas(canvasRef.current, {
        width,
        height,
        backgroundColor: "transparent",
      });

      // Enable drawing mode
      canvas.isDrawingMode = true;
      
      // Configure brush for handwriting feel
      if (canvas.freeDrawingBrush) {
        canvas.freeDrawingBrush.width = 2;
        canvas.freeDrawingBrush.color = "#1a1a1a";
      }

      // Load existing data if provided
      if (canvasData) {
        try {
          canvas.loadFromJSON(canvasData, () => {
            canvas?.renderAll();
          });
        } catch (error) {
          console.error("Error loading canvas data:", error);
        }
      }

      // Handle drawing state
      canvas.on("path:created", () => {
        setIsDrawing(true);
        // Auto-save after a short delay
        setTimeout(() => {
          const data = JSON.stringify(canvas?.toJSON() || {});
          onSave?.(data);
        }, 500);
      });

      canvas.on("mouse:up", () => {
        setIsDrawing(false);
      });

      fabricCanvasRef.current = canvas;
    });

    return () => {
      if (canvas) {
        canvas.dispose();
        canvas = null;
      }
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
        fabricCanvasRef.current = null;
      }
    };
  }, []);

  // Handle data updates
  useEffect(() => {
    if (fabricCanvasRef.current && canvasData) {
      try {
        fabricCanvasRef.current.loadFromJSON(canvasData, () => {
          fabricCanvasRef.current?.renderAll();
        });
      } catch (error) {
        console.error("Error updating canvas data:", error);
      }
    }
  }, [canvasData]);

  // Handle resize
  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.setDimensions({ width, height });
      fabricCanvasRef.current.renderAll();
    }
  }, [width, height]);

  return (
    <div className={`canvas-container ${isDrawing ? "drawing" : ""} ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}

