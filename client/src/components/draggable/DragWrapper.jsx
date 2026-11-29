import Draggable from 'react-draggable';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setYoutubePos } from '../../app/cardPositions/YoutubeCard';

let GLOBAL_Z = 50;

export const DragWrapper = ({ children, defaultX, defaultY }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [wire, wireshark] = useState(true)
  const [latency, setLatency] = useState(true)
  
  const delay = useDispatch()
  const nodeRef = React.useRef(null);
  const dispatch = useDispatch();
  const network = useDispatch()
  
  const setDelay = (data) => {
     data.time(seconds, data.x)
  }

  const networkHandle = (networkData) => {
    setDelay(1000)
    dispatch(setNetwork(networkData.x, networkData.y))
  }
  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const changePosition = (data) => {
    dispatch(setYoutubePos(data.x, data.y));
  };

  return (
    <>
      <Draggable
        position={{ x: defaultX, y: defaultY }}
        onMouseDown={handleMouseDown}
        onStop={(_, data) => {
          setIsDragging(false);
          changePosition(data);
        }}
        onDrag={changePosition}
        nodeRef={nodeRef}
      >
        <div ref={nodeRef} onMouseDown={handleMouseDown}>
          {children}
        </div>
      </Draggable>
    </>
  );
};
