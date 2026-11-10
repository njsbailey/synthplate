import { useState, useRef, useCallback } from 'react';
import { ControlId } from './types';

export const useHoverController = () => {
  const [activeControl, setActiveControl] = useState<ControlId | null>(null);
  const isPinnedRef = useRef<boolean>(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHover = useCallback((id: string | null) => {
    if (id) {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
        leaveTimeoutRef.current = null;
      }
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);

      if (!isPinnedRef.current) {
        hoverTimeoutRef.current = setTimeout(() => {
          setActiveControl(id as ControlId);
        }, 50);
      }
    } else {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      if (!isPinnedRef.current) {
        leaveTimeoutRef.current = setTimeout(() => {
          setActiveControl(null);
        }, 280);
      }
    }
  }, []);

  const handleSelect = useCallback((id: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current);
    isPinnedRef.current = true;
    setActiveControl(id as ControlId);
  }, []);

  const handleLabelEnter = useCallback(() => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
  }, []);

  const handleLabelLeave = useCallback(() => {
    if (!isPinnedRef.current) {
      leaveTimeoutRef.current = setTimeout(() => {
        setActiveControl(null);
      }, 240);
    }
  }, []);

  const clearSelection = useCallback(() => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current);
    isPinnedRef.current = false;
    setActiveControl(null);
  }, []);

  return {
    activeControl,
    handleHover,
    handleSelect,
    handleLabelEnter,
    handleLabelLeave,
    clearSelection,
  };
};
