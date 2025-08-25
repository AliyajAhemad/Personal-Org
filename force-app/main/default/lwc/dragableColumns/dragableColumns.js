import { LightningElement, track } from 'lwc';

export default class DragableColumns extends LightningElement {
    @track sections = [];
    @track data = [];
    @track preparedTableData = [];
    nextId = 1;
    dragSectionId = null;

    connectedCallback() {
        this.addSection('Name', 'name');
        this.addSection('Age', 'age');
        this.addSection('Email', 'email');
        this.loadSampleData();
    }

    prepareTableData() {
        this.preparedTableData = this.data.map(record => {
            const cells = this.sections.map(section => {
                return {
                    key: section.id,
                    value: record[section.name] || '-'
                };
            });
            return {
                id: record.id,
                cells: cells
            };
        });
    }

    addSection(label, name) {
        this.sections = [...this.sections, {
            id: `section-${this.nextId++}`,
            label: label,
            name: name.toLowerCase().replace(/\s+/g, '_')
        }];
        this.prepareTableData();
    }

    handleAddSection() {
        this.addSection(`New Field ${this.nextId}`, `field_${this.nextId}`);
    }

    handleRemoveSection(event) {
        const sectionId = event.currentTarget.dataset.id;
        this.sections = this.sections.filter(section => section.id !== sectionId);
        this.prepareTableData();
    }

    handleLabelChange(event) {
        const sectionId = event.currentTarget.dataset.id;
        const newLabel = event.target.value;
        
        this.sections = this.sections.map(section => {
            if (section.id === sectionId) {
                return { ...section, label: newLabel };
            }
            return section;
        });
        this.prepareTableData();
    }

    handleNameChange(event) {
        const sectionId = event.currentTarget.dataset.id;
        const newName = event.target.value.toLowerCase().replace(/\s+/g, '_');
        
        this.sections = this.sections.map(section => {
            if (section.id === sectionId) {
                return { ...section, name: newName };
            }
            return section;
        });
        this.prepareTableData();
    }

    handleDragStart(event) {
        this.dragSectionId = event.target.closest('[data-id]').dataset.id;
        event.target.classList.add('dragging');
    }

    handleDragOver(event) {
        event.preventDefault();
        const targetElement = event.target.closest('.card');
        if (targetElement) {
            targetElement.classList.add('drag-over');
        }
    }

    handleDrop(event) {
        event.preventDefault();
        const targetElement = event.target.closest('.card');
        if (targetElement) {
            targetElement.classList.remove('drag-over');
            
            const targetSectionId = targetElement.dataset.id;
            if (this.dragSectionId && this.dragSectionId !== targetSectionId) {
                this.reorderSections(this.dragSectionId, targetSectionId);
            }
        }
    }

    reorderSections(draggedId, targetId) {
        const draggedIndex = this.sections.findIndex(s => s.id === draggedId);
        const targetIndex = this.sections.findIndex(s => s.id === targetId);
        
        if (draggedIndex >= 0 && targetIndex >= 0) {
            const newSections = [...this.sections];
            const [removed] = newSections.splice(draggedIndex, 1);
            newSections.splice(targetIndex, 0, removed);
            this.sections = newSections;
            this.prepareTableData();
        }
    }

    loadSampleData() {
        this.data = [
            { id: '1', name: 'John Doe', age: 30, email: 'john@example.com' },
            { id: '2', name: 'Jane Smith', age: 25, email: 'jane@example.com' },
            { id: '3', name: 'Bob Johnson', age: 35, email: 'bob@example.com' }
        ];
        this.prepareTableData();
    }

    refreshData() {
        this.loadSampleData();
    }
}