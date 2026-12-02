import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Button } from '@/components/ui/button';
import { Trash2, GripVertical, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const DragReorderList = ({ items, onReorder, onDelete, onAdd, renderItem, itemName = 'Item' }) => {
  
  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const newItems = Array.from(items);
    const [reorderedItem] = newItems.splice(result.source.index, 1);
    newItems.splice(result.destination.index, 0, reorderedItem);
    
    onReorder(newItems);
  };

  return (
    <div className="space-y-4">
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="droppable-list">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-4"
            >
              {items.map((item, index) => {
                const dragId = item.id ? item.id.toString() : `item-${index}-${Date.now()}`;
                
                return (
                  <Draggable key={dragId} draggableId={dragId} index={index}>
                    {(provided, snapshot) => (
                      <Card
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`relative group ${snapshot.isDragging ? 'shadow-lg ring-2 ring-primary/50 bg-white z-50' : 'border-l-4 border-l-primary-custom/50'}`}
                        style={{ ...provided.draggableProps.style }}
                      >
                        <CardContent className="p-4 flex gap-4 items-start">
                          <div
                            {...provided.dragHandleProps}
                            className="mt-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
                          >
                            <GripVertical className="w-5 h-5" />
                          </div>

                          <div className="flex-1 min-w-0">
                            {renderItem(item, index)}
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 shrink-0"
                            onClick={() => onDelete(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </CardContent>
                      </Card>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {onAdd && (
        <Button onClick={onAdd} className="w-full border-dashed" variant="outline">
          <Plus className="w-4 h-4 mr-2" /> Add {itemName}
        </Button>
      )}
    </div>
  );
};

export default DragReorderList;